<template>
  <AppLayout title="Dashboard">
    <div class="space-y-6 animate-fade-in">
      <!-- Welcome + refresh -->
      <div class="flex items-center justify-between">
        <div>
          <h2 class="font-display text-2xl font-bold text-surface-900 dark:text-surface-100">Good {{ timeOfDay }}, {{ authStore.user?.name?.split(' ')[0] }} 👋</h2>
          <p class="text-sm text-surface-500 mt-1">
            Last updated: {{ lastUpdated ? formatDate(lastUpdated, 'HH:mm:ss') : 'Loading...' }}
          </p>
        </div>
        <button @click="refresh" class="btn-secondary gap-2" :disabled="loading">
          <ArrowPathIcon :class="['w-4 h-4', loading ? 'animate-spin' : '']" />
          Refresh
        </button>
      </div>

      <!-- Stats row -->
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard icon="💰" label="Metals Tracked" :value="metals.length" trend="up" trendLabel="+2 this week" icon-bg="bg-primary-100 dark:bg-primary-900/30" />
        <StatCard icon="⭐" label="Favorites" :value="favoriteMetals.length" trend="up" trendLabel="2 of 6" icon-bg="bg-gold-100 dark:bg-gold-900/30" />
        <StatCard icon="🔔" label="Active Alerts" :value="activeAlerts.length" trend="up" trendLabel="monitoring" icon-bg="bg-blue-100 dark:bg-blue-900/30" />
        <StatCard icon="📈" label="Forecast Accuracy" value="78.4%" trend="up" trendLabel="+2.1% MoM" icon-bg="bg-violet-100 dark:bg-violet-900/30" />
      </div>

      <!-- Favorites -->
      <div v-if="favoriteMetals.length">
        <h3 class="font-display font-semibold text-surface-900 dark:text-surface-100 mb-3">⭐ Favorites</h3>
        <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <MetalCard v-for="metal in favoriteMetals" :key="metal.id" :metal="metal" />
        </div>
      </div>

      <!-- All Metals -->
      <div>
        <div class="flex items-center justify-between mb-3">
          <h3 class="font-display font-semibold text-surface-900 dark:text-surface-100">All Metals</h3>
          <div class="flex gap-2">
            <button v-for="cat in categories" :key="cat.value" @click="metalsStore.filterCategory = cat.value"
              :class="['btn-sm', metalsStore.filterCategory === cat.value ? 'btn-primary' : 'btn-secondary']">
              {{ cat.label }}
            </button>
          </div>
        </div>
        <div v-if="loading" class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div v-for="i in 6" :key="i" class="skeleton h-56 rounded-2xl"></div>
        </div>
        <div v-else class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <MetalCard v-for="metal in filteredMetals" :key="metal.id" :metal="metal" />
        </div>
      </div>

      <!-- News -->
      <div class="grid lg:grid-cols-3 gap-6">
        <div class="lg:col-span-2">
          <NewsWidget />
        </div>
        <div class="space-y-4">
          <div class="card p-5">
            <h3 class="font-display font-semibold mb-4 text-surface-900 dark:text-surface-100">Market Summary</h3>
            <div class="space-y-3">
              <div v-for="metal in metals.slice(0,4)" :key="metal.id" class="flex items-center justify-between">
                <div class="flex items-center gap-2">
                  <span>{{ metal.icon }}</span>
                  <span class="text-sm font-medium text-surface-700 dark:text-surface-300">{{ metal.name }}</span>
                </div>
                <div class="text-right">
                  <p class="text-sm font-mono font-semibold text-surface-900 dark:text-surface-100">${{ metal.currentPrice.toLocaleString('en-US', {minimumFractionDigits:2, maximumFractionDigits:2}) }}</p>
                  <p :class="['text-xs', metal.changePercent >= 0 ? 'text-primary-500' : 'text-red-400']">{{ metal.changePercent >= 0 ? '+' : '' }}{{ metal.changePercent.toFixed(2) }}%</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </AppLayout>
</template>

<script setup>
import { onMounted, computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useAuthStore } from '@/stores/auth'
import { useMetalsStore } from '@/stores/metals'
import { useAlertsStore } from '@/stores/alerts'
import AppLayout from '@/components/layout/AppLayout.vue'
import MetalCard from '@/components/metal/MetalCard.vue'
import StatCard from '@/components/common/StatCard.vue'
import NewsWidget from '@/components/dashboard/NewsWidget.vue'
import { ArrowPathIcon } from '@heroicons/vue/24/outline'
import { formatDate } from '@/utils/formatters'

const authStore = useAuthStore()
const metalsStore = useMetalsStore()
const alertsStore = useAlertsStore()
const { metals, filteredMetals, favoriteMetals, loading, lastUpdated } = storeToRefs(metalsStore)
const { activeAlerts } = storeToRefs(alertsStore)

const timeOfDay = computed(() => {
  const h = new Date().getHours()
  if (h < 12) return 'morning'
  if (h < 17) return 'afternoon'
  return 'evening'
})

const categories = [
  { value: 'all', label: 'All' },
  { value: 'precious', label: 'Precious' },
  { value: 'industrial', label: 'Industrial' },
]

const refresh = async () => {
  await metalsStore.refreshPrices()
}

onMounted(async () => {
  await metalsStore.fetchMetals()
  await alertsStore.fetchAlerts()
})
</script>
