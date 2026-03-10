<script setup>
import { onMounted, computed } from 'vue'
import AppLayout from '@/layouts/AppLayout.vue'
import MetalCard from '@/components/common/MetalCard.vue'
import NewsCard from '@/components/common/NewsCard.vue'
import LoadingSkeleton from '@/components/common/LoadingSkeleton.vue'
import { useMetalsStore } from '@/stores/metals'
import { useNewsStore } from '@/stores/news'
import { useAlertsStore } from '@/stores/alerts'
import { useAuthStore } from '@/stores/auth'
import { TrendingUp, Bell, Star, RefreshCw, Clock } from 'lucide-vue-next'
import dayjs from 'dayjs'
import { formatPrice } from '@/utils/mockData'

const metalsStore = useMetalsStore()
const newsStore = useNewsStore()
const alertsStore = useAlertsStore()
const authStore = useAuthStore()

const favoriteMetals = computed(() =>
  metalsStore.metals.filter(m => authStore.user?.favoriteMetals?.includes(m.id))
)

const topMover = computed(() => {
  if (!metalsStore.metals.length) return null
  return [...metalsStore.metals].sort((a, b) => Math.abs(b.changePercent) - Math.abs(a.changePercent))[0]
})

async function refresh() {
  await Promise.all([metalsStore.fetchMetals(), newsStore.fetchNews()])
}

onMounted(() => {
  refresh()
})
</script>

<template>
  <AppLayout>
    <div class="max-w-7xl mx-auto animate-fade-in">
      <!-- Header -->
      <div class="flex items-center justify-between mb-8">
        <div>
          <h1 class="section-title">Dashboard</h1>
          <p class="section-subtitle">Welcome back, {{ authStore.user?.name?.split(' ')[0] }} 👋</p>
        </div>
        <button class="btn-ghost gap-2" @click="refresh">
          <RefreshCw :class="['w-4 h-4', metalsStore.loading ? 'animate-spin' : '']" />
          Refresh
        </button>
      </div>

      <!-- Quick stats -->
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div class="stat-card">
          <span class="stat-label">Watching</span>
          <span class="stat-value">{{ metalsStore.metals.length }}</span>
          <span class="text-xs text-slate-500 mt-1">metal markets</span>
        </div>
        <div class="stat-card">
          <span class="stat-label">Active Alerts</span>
          <span class="stat-value">{{ alertsStore.activeAlerts.length }}</span>
          <span class="text-xs text-slate-500 mt-1">price triggers</span>
        </div>
        <div class="stat-card">
          <span class="stat-label">Favorites</span>
          <span class="stat-value">{{ favoriteMetals.length }}</span>
          <span class="text-xs text-slate-500 mt-1">starred metals</span>
        </div>
        <div class="stat-card" v-if="topMover">
          <span class="stat-label">Top Mover</span>
          <span class="stat-value text-lg">{{ topMover.name }}</span>
          <span :class="['text-xs font-display font-600 mt-1', topMover.changePercent >= 0 ? 'text-green-400' : 'text-red-400']">
            {{ topMover.changePercent >= 0 ? '+' : '' }}{{ topMover.changePercent.toFixed(2) }}%
          </span>
        </div>
      </div>

      <!-- Favorites section -->
      <div v-if="favoriteMetals.length > 0" class="mb-8">
        <div class="flex items-center gap-2 mb-4">
          <Star class="w-4 h-4 text-gold-400 fill-gold-400" />
          <h2 class="font-display font-700 text-slate-200">Favorites</h2>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          <MetalCard v-for="metal in favoriteMetals" :key="metal.id" :metal="metal" />
        </div>
      </div>

      <!-- All metals -->
      <div class="mb-8">
        <div class="flex items-center justify-between mb-4">
          <div class="flex items-center gap-2">
            <TrendingUp class="w-4 h-4 text-slate-400" />
            <h2 class="font-display font-700 text-slate-200">All Markets</h2>
          </div>
          <div v-if="metalsStore.lastUpdated" class="flex items-center gap-1.5 text-xs text-slate-500">
            <Clock class="w-3 h-3" />
            Updated {{ dayjs(metalsStore.lastUpdated).format('HH:mm') }}
          </div>
        </div>

        <LoadingSkeleton v-if="metalsStore.loading" type="card" :count="6" />
        <div v-else class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          <MetalCard v-for="metal in metalsStore.metals" :key="metal.id" :metal="metal" />
        </div>
      </div>

      <!-- News -->
      <div>
        <div class="flex items-center gap-2 mb-4">
          <Bell class="w-4 h-4 text-slate-400" />
          <h2 class="font-display font-700 text-slate-200">Market News</h2>
        </div>
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-3">
          <NewsCard
            v-for="item in newsStore.latestNews"
            :key="item.id"
            :item="item"
          />
        </div>
      </div>
    </div>
  </AppLayout>
</template>
