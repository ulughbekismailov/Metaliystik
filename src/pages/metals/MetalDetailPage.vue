<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AppLayout from '@/layouts/AppLayout.vue'
import PriceChart from '@/components/charts/PriceChart.vue'
import NewsCard from '@/components/common/NewsCard.vue'
import AlertForm from '@/components/alerts/AlertForm.vue'
import LoadingSkeleton from '@/components/common/LoadingSkeleton.vue'
import { useMetalsStore } from '@/stores/metals'
import { useNewsStore } from '@/stores/news'
import { useAuthStore } from '@/stores/auth'
import { useAlertsStore } from '@/stores/alerts'
import { TrendingUp, TrendingDown, Star, Bell, ArrowLeft, Activity, Volume2 } from 'lucide-vue-next'
import { formatPrice, formatLargeNumber } from '@/utils/mockData'
import dayjs from 'dayjs'

const route = useRoute()
const router = useRouter()
const metalsStore = useMetalsStore()
const newsStore = useNewsStore()
const authStore = useAuthStore()
const alertsStore = useAlertsStore()

const selectedRange = ref('30d')
const showAlertForm = ref(false)

const metal = computed(() => metalsStore.selectedMetal)
const chartData = computed(() => metalsStore.getMetalHistory(metal.value?.id, selectedRange.value))
const metalNews = computed(() => newsStore.getNewsByMetal(metal.value?.id))

const isUp = computed(() => (metal.value?.changePercent || 0) >= 0)
const isFavorite = computed(() => authStore.user?.favoriteMetals?.includes(metal.value?.id))

const forecastRows = computed(() => {
  if (!metal.value?.forecast) return []
  return [
    { label: 'Tomorrow', key: 'tomorrow', icon: '📅' },
    { label: '3 Days', key: 'week', icon: '📆' },
    { label: '1 Month', key: 'month', icon: '📊' },
  ].map(row => ({
    ...row,
    ...metal.value.forecast[row.key],
  }))
})

const confidenceColor = { high: 'text-green-400', medium: 'text-gold-400', low: 'text-red-400' }
const confidenceIcon = { high: '✅', medium: '⚠️', low: '⛔' }

function toggleFavorite() {
  authStore.toggleFavoriteMetal(metal.value.id)
}

onMounted(async () => {
  await metalsStore.fetchMetalById(route.params.id)
  if (metal.value) {
    await newsStore.fetchNews(metal.value.id)
  }
})
</script>

<template>
  <AppLayout>
    <div class="max-w-6xl mx-auto">
      <!-- Back button -->
      <button class="btn-ghost mb-6 -ml-2" @click="router.back()">
        <ArrowLeft class="w-4 h-4" />
        Back
      </button>

      <!-- Loading -->
      <LoadingSkeleton v-if="metalsStore.loadingDetail" type="detail" />

      <template v-else-if="metal">
        <!-- Header -->
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div class="flex items-center gap-4">
            <div
              class="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl"
              :style="{ backgroundColor: metal.bgColor, border: `1px solid ${metal.borderColor}` }"
            >
              {{ metal.icon }}
            </div>
            <div>
              <h1 class="font-display font-800 text-3xl text-slate-100">{{ metal.name }}</h1>
              <p class="text-slate-500 font-mono text-sm">{{ metal.symbol }} / USD per {{ metal.unit }}</p>
            </div>
          </div>
          <div class="flex items-center gap-2">
            <button
              class="btn-secondary gap-2"
              @click="toggleFavorite"
            >
              <Star :class="['w-4 h-4', isFavorite ? 'text-gold-400 fill-gold-400' : '']" />
              {{ isFavorite ? 'Favorited' : 'Favorite' }}
            </button>
            <button class="btn-primary gap-2" @click="showAlertForm = !showAlertForm">
              <Bell class="w-4 h-4" />
              Set Alert
            </button>
          </div>
        </div>

        <!-- Price + Stats row -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
          <!-- Main price -->
          <div class="lg:col-span-2 card">
            <div class="flex items-start justify-between mb-2">
              <div>
                <div class="font-display font-800 text-4xl text-slate-100 tracking-tight">
                  {{ formatPrice(metal.currentPrice) }}
                </div>
                <div class="flex items-center gap-2 mt-2">
                  <TrendingUp v-if="isUp" class="w-4 h-4 text-green-400" />
                  <TrendingDown v-else class="w-4 h-4 text-red-400" />
                  <span :class="['font-display font-700 text-lg', isUp ? 'text-green-400' : 'text-red-400']">
                    {{ isUp ? '+' : '' }}{{ metal.changePercent.toFixed(2) }}%
                  </span>
                  <span :class="['font-display font-600', isUp ? 'text-green-400' : 'text-red-400']">
                    ({{ isUp ? '+' : '' }}{{ formatPrice(metal.change) }})
                  </span>
                  <span class="text-slate-500 text-sm">today</span>
                </div>
              </div>
              <!-- Range buttons -->
              <div class="flex gap-1">
                <button
                  v-for="r in ['7d', '30d']"
                  :key="r"
                  :class="[
                    'px-3 py-1.5 rounded-lg text-xs font-display font-600 transition-all',
                    selectedRange === r
                      ? 'bg-gold-500/20 text-gold-400'
                      : 'text-slate-500 hover:text-slate-300',
                  ]"
                  @click="selectedRange = r"
                >
                  {{ r }}
                </button>
              </div>
            </div>

            <!-- Chart -->
            <PriceChart
              :data="chartData"
              :color="metal.color"
              :range="selectedRange"
              :height="240"
            />
          </div>

          <!-- Stats sidebar -->
          <div class="space-y-3">
            <div class="card py-4">
              <div class="space-y-4">
                <div class="flex justify-between items-center">
                  <span class="text-xs text-slate-500 uppercase tracking-wider font-display">24h High</span>
                  <span class="font-display font-600 text-green-400">{{ formatPrice(metal.high24h) }}</span>
                </div>
                <div class="flex justify-between items-center">
                  <span class="text-xs text-slate-500 uppercase tracking-wider font-display">24h Low</span>
                  <span class="font-display font-600 text-red-400">{{ formatPrice(metal.low24h) }}</span>
                </div>
                <div class="divider" />
                <div class="flex justify-between items-center">
                  <span class="text-xs text-slate-500 uppercase tracking-wider font-display">Volume 24h</span>
                  <span class="font-display font-600 text-slate-200">{{ formatLargeNumber(metal.volume24h) }}</span>
                </div>
                <div class="flex justify-between items-center">
                  <span class="text-xs text-slate-500 uppercase tracking-wider font-display">Market Cap</span>
                  <span class="font-display font-600 text-slate-200">{{ formatLargeNumber(metal.marketCap) }}</span>
                </div>
                <div class="flex justify-between items-center">
                  <span class="text-xs text-slate-500 uppercase tracking-wider font-display">Category</span>
                  <span class="badge badge-neutral capitalize">{{ metal.category }}</span>
                </div>
              </div>
            </div>

            <!-- Alert form -->
            <Transition name="slide-up">
              <AlertForm v-if="showAlertForm" :metal="metal" @close="showAlertForm = false" />
            </Transition>
          </div>
        </div>

        <!-- AI Forecast -->
        <div class="card mb-6">
          <div class="flex items-center gap-2 mb-5">
            <Activity class="w-4.5 h-4.5 text-gold-400" />
            <h2 class="font-display font-700 text-slate-100">AI Price Forecast</h2>
            <span class="badge bg-gold-500/20 text-gold-400 border-gold-500/30 text-xs ml-auto">Powered by ML</span>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div
              v-for="row in forecastRows"
              :key="row.key"
              class="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50"
            >
              <div class="flex items-center justify-between mb-3">
                <span class="text-xs text-slate-500 font-display uppercase tracking-wider">{{ row.label }}</span>
                <span :class="['text-xs font-display', confidenceColor[row.confidence]]">
                  {{ confidenceIcon[row.confidence] }} {{ row.confidence }}
                </span>
              </div>
              <div class="font-display font-700 text-xl text-slate-100 mb-1">
                {{ formatPrice(row.price) }}
              </div>
              <div class="flex items-center gap-1">
                <TrendingUp v-if="row.direction === 'up'" class="w-3.5 h-3.5 text-green-400" />
                <TrendingDown v-else class="w-3.5 h-3.5 text-red-400" />
                <span :class="['text-sm font-display font-600', row.direction === 'up' ? 'text-green-400' : 'text-red-400']">
                  {{ row.direction === 'up' ? '+' : '' }}{{ row.change?.toFixed(2) }}%
                </span>
              </div>
            </div>
          </div>
          <p class="text-xs text-slate-600 mt-4 font-body">
            ⚠️ AI forecasts are generated by machine learning models and should not be considered financial advice. Past performance does not guarantee future results.
          </p>
        </div>

        <!-- Description -->
        <div class="card mb-6">
          <h2 class="font-display font-700 text-slate-100 mb-3">About {{ metal.name }}</h2>
          <p class="text-slate-400 font-body text-sm leading-relaxed">{{ metal.description }}</p>
        </div>

        <!-- News -->
        <div>
          <h2 class="font-display font-700 text-slate-100 mb-4">Related News</h2>
          <div v-if="metalNews.length" class="space-y-3">
            <NewsCard v-for="item in metalNews" :key="item.id" :item="item" />
          </div>
          <div v-else class="card text-center py-8">
            <p class="text-slate-500 font-body text-sm">No recent news for {{ metal.name }}</p>
          </div>
        </div>
      </template>
    </div>
  </AppLayout>
</template>
