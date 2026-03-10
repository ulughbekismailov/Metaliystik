<template>
  <AppLayout :title="metal?.name || 'Metal Detail'">
    <div v-if="loading" class="space-y-6">
      <div class="skeleton h-32 rounded-2xl"></div>
      <div class="grid md:grid-cols-2 gap-6">
        <div class="skeleton h-64 rounded-2xl"></div>
        <div class="skeleton h-64 rounded-2xl"></div>
      </div>
    </div>

    <div v-else-if="metal" class="space-y-6 animate-fade-in">
      <!-- Header card -->
      <div :class="['card p-6 bg-gradient-to-br', metal.bgColor, 'border-0']">
        <div class="flex items-start justify-between flex-wrap gap-4">
          <div class="flex items-center gap-4">
            <div class="text-5xl">{{ metal.icon }}</div>
            <div>
              <div class="flex items-center gap-3 mb-1">
                <h1 class="font-display text-3xl font-bold text-surface-900 dark:text-surface-100">{{ metal.name }}</h1>
                <span class="badge badge-gray font-mono">{{ metal.symbol }}</span>
                <span class="badge badge-gray capitalize">{{ metal.category }}</span>
              </div>
              <p class="text-surface-500 text-sm max-w-lg">{{ metal.description }}</p>
            </div>
          </div>
          <div class="text-right">
            <p class="font-display text-4xl font-bold text-surface-900 dark:text-surface-100 mb-1">${{ metal.currentPrice.toLocaleString('en-US', {minimumFractionDigits:2}) }}</p>
            <span :class="['badge text-sm', metal.changePercent >= 0 ? 'badge-green' : 'badge-red']">
              {{ metal.changePercent >= 0 ? '▲' : '▼' }} {{ Math.abs(metal.changePercent).toFixed(2) }}%
            </span>
          </div>
        </div>

        <!-- Quick stats -->
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
          <div class="bg-white/60 dark:bg-surface-900/60 rounded-xl p-3 text-center">
            <p class="text-xs text-surface-400 mb-1">24h High</p>
            <p class="font-mono font-semibold text-primary-600 dark:text-primary-400">${{ metal.high24h.toLocaleString() }}</p>
          </div>
          <div class="bg-white/60 dark:bg-surface-900/60 rounded-xl p-3 text-center">
            <p class="text-xs text-surface-400 mb-1">24h Low</p>
            <p class="font-mono font-semibold text-red-500">${{ metal.low24h.toLocaleString() }}</p>
          </div>
          <div class="bg-white/60 dark:bg-surface-900/60 rounded-xl p-3 text-center">
            <p class="text-xs text-surface-400 mb-1">Volume</p>
            <p class="font-mono font-semibold text-surface-700 dark:text-surface-300">{{ metal.volume }}</p>
          </div>
          <div class="bg-white/60 dark:bg-surface-900/60 rounded-xl p-3 text-center">
            <p class="text-xs text-surface-400 mb-1">Market Cap</p>
            <p class="font-mono font-semibold text-surface-700 dark:text-surface-300">{{ metal.marketCap }}</p>
          </div>
        </div>
      </div>

      <!-- Main content grid -->
      <div class="grid lg:grid-cols-3 gap-6">
        <div class="lg:col-span-2 space-y-6">
          <PriceChart :historical-data="historicalData[metal.id]" :color="metal.color" :metal-name="metal.name" />
          <ForecastSection :metal="metal" />
          <NewsWidget :metal-id="metal.id" />
        </div>
        <div class="space-y-6">
          <AlertForm :metal="metal" />
          <!-- Related metals -->
          <div class="card p-5">
            <h3 class="font-display font-semibold text-surface-900 dark:text-surface-100 mb-4">Related Metals</h3>
            <div class="space-y-3">
              <router-link v-for="m in relatedMetals" :key="m.id" :to="`/metal/${m.id}`"
                class="flex items-center gap-3 p-2 rounded-xl hover:bg-surface-50 dark:hover:bg-surface-800 transition-colors">
                <span class="text-xl">{{ m.icon }}</span>
                <div class="flex-1">
                  <p class="text-sm font-medium text-surface-900 dark:text-surface-100">{{ m.name }}</p>
                  <p class="text-xs text-surface-400 font-mono">${{ m.currentPrice.toLocaleString('en-US', {minimumFractionDigits:2}) }}</p>
                </div>
                <span :class="['badge text-xs', m.changePercent >= 0 ? 'badge-green' : 'badge-red']">{{ m.changePercent >= 0 ? '+' : '' }}{{ m.changePercent.toFixed(2) }}%</span>
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div v-else class="text-center py-24">
      <p class="text-4xl mb-4">🔍</p>
      <h2 class="font-display text-xl font-semibold mb-2">Metal not found</h2>
      <router-link to="/dashboard" class="btn-primary">Back to Dashboard</router-link>
    </div>
  </AppLayout>
</template>

<script setup>
import { computed, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useMetalsStore } from '@/stores/metals'
import AppLayout from '@/components/layout/AppLayout.vue'
import PriceChart from '@/components/metal/PriceChart.vue'
import ForecastSection from '@/components/metal/ForecastSection.vue'
import AlertForm from '@/components/metal/AlertForm.vue'
import NewsWidget from '@/components/dashboard/NewsWidget.vue'

const route = useRoute()
const metalsStore = useMetalsStore()
const { selectedMetal: metal, historicalData, detailLoading: loading, metals } = storeToRefs(metalsStore)

const relatedMetals = computed(() =>
  metals.value.filter(m => m.id !== Number(route.params.id) && m.category === metal.value?.category).slice(0, 3)
)

const loadMetal = () => metalsStore.fetchMetalDetail(route.params.id)

onMounted(async () => {
  if (!metals.value.length) await metalsStore.fetchMetals()
  await loadMetal()
})

watch(() => route.params.id, loadMetal)
</script>
