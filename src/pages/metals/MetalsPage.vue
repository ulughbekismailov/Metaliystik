<script setup>
import { ref, computed, onMounted } from 'vue'
import PublicLayout from '@/layouts/PublicLayout.vue'
import AppLayout from '@/layouts/AppLayout.vue'
import MetalCard from '@/components/common/MetalCard.vue'
import LoadingSkeleton from '@/components/common/LoadingSkeleton.vue'
import { useMetalsStore } from '@/stores/metals'
import { useAuthStore } from '@/stores/auth'
import { Search, Filter } from 'lucide-vue-next'

const metalsStore = useMetalsStore()
const authStore = useAuthStore()

const search = ref('')
const category = ref('all')

const filtered = computed(() => {
  let list = metalsStore.metals
  if (search.value) {
    const q = search.value.toLowerCase()
    list = list.filter(m => m.name.toLowerCase().includes(q) || m.symbol.toLowerCase().includes(q))
  }
  if (category.value !== 'all') {
    list = list.filter(m => m.category === category.value)
  }
  return list
})

onMounted(() => metalsStore.fetchMetals())

const Layout = computed(() => authStore.isAuthenticated ? AppLayout : PublicLayout)
</script>

<template>
  <component :is="Layout">
    <div class="max-w-7xl mx-auto" :class="authStore.isAuthenticated ? '' : 'px-4 sm:px-6 lg:px-8 py-12'">
      <!-- Header -->
      <div class="mb-8">
        <h1 class="section-title text-3xl">Metal Markets</h1>
        <p class="section-subtitle">Live prices and AI forecasts for precious and industrial metals</p>
      </div>

      <!-- Filters -->
      <div class="flex flex-col sm:flex-row gap-3 mb-6">
        <div class="relative flex-1 max-w-xs">
          <Search class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input v-model="search" type="search" placeholder="Search metals..." class="input-field pl-10" />
        </div>
        <div class="flex gap-2">
          <button
            v-for="cat in ['all', 'precious', 'industrial']"
            :key="cat"
            :class="[
              'px-4 py-2.5 rounded-xl text-sm font-display font-600 border capitalize transition-all',
              category === cat
                ? 'bg-gold-500/20 text-gold-400 border-gold-500/40'
                : 'bg-slate-800 text-slate-400 border-slate-700 hover:border-slate-600',
            ]"
            @click="category = cat"
          >
            {{ cat }}
          </button>
        </div>
      </div>

      <!-- Grid -->
      <LoadingSkeleton v-if="metalsStore.loading" type="card" :count="6" />
      <div v-else class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        <MetalCard v-for="metal in filtered" :key="metal.id" :metal="metal" />
      </div>

      <div v-if="!metalsStore.loading && filtered.length === 0" class="py-20 text-center">
        <div class="text-4xl mb-4">🔍</div>
        <p class="font-display font-600 text-slate-400">No metals match your search</p>
      </div>
    </div>
  </component>
</template>
