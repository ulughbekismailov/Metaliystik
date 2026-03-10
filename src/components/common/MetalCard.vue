<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { TrendingUp, TrendingDown, Star, ArrowRight } from 'lucide-vue-next'
import { formatPrice } from '@/utils/mockData'

const props = defineProps({
  metal: { type: Object, required: true },
  showActions: { type: Boolean, default: true },
})

const router = useRouter()
const authStore = useAuthStore()

const isUp = computed(() => props.metal.changePercent >= 0)
const isFavorite = computed(() => authStore.user?.favoriteMetals?.includes(props.metal.id))

const forecastDirection = computed(() => props.metal.forecast?.tomorrow?.direction || 'up')
const forecastConfidence = computed(() => props.metal.forecast?.tomorrow?.confidence || 'medium')

const confidenceColor = {
  high: 'text-green-400',
  medium: 'text-gold-400',
  low: 'text-red-400',
}

const confidenceIcon = {
  high: '✅',
  medium: '⚠️',
  low: '⛔',
}

function goToDetail() {
  if (authStore.isAuthenticated) {
    router.push(`/metals/${props.metal.id}`)
  } else {
    router.push('/register')
  }
}

function toggleFavorite(e) {
  e.stopPropagation()
  authStore.toggleFavoriteMetal(props.metal.id)
}
</script>

<template>
  <div
    class="card group cursor-pointer hover:border-slate-700 hover:-translate-y-1 transition-all duration-300 relative overflow-hidden"
    :style="{ borderColor: `${metal.borderColor}` }"
    @click="goToDetail"
  >
    <!-- Glow effect -->
    <div
      class="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
      :style="{ background: `radial-gradient(circle at 50% 0%, ${metal.bgColor}, transparent 70%)` }"
    />

    <!-- Header -->
    <div class="flex items-start justify-between mb-4 relative">
      <div class="flex items-center gap-3">
        <div
          class="w-11 h-11 rounded-xl flex items-center justify-center text-2xl"
          :style="{ backgroundColor: metal.bgColor, border: `1px solid ${metal.borderColor}` }"
        >
          {{ metal.icon }}
        </div>
        <div>
          <h3 class="font-display font-700 text-slate-100">{{ metal.name }}</h3>
          <p class="text-xs text-slate-500 font-mono">{{ metal.symbol }} / {{ metal.unit }}</p>
        </div>
      </div>

      <button
        v-if="showActions && authStore.isAuthenticated"
        class="p-1.5 rounded-lg hover:bg-slate-800 transition-colors"
        @click="toggleFavorite"
      >
        <Star
          :class="['w-4 h-4 transition-colors', isFavorite ? 'text-gold-400 fill-gold-400' : 'text-slate-600 hover:text-gold-400']"
        />
      </button>
    </div>

    <!-- Price -->
    <div class="mb-4">
      <div class="font-display font-700 text-2xl text-slate-100 tracking-tight">
        {{ formatPrice(metal.currentPrice) }}
      </div>
      <div class="flex items-center gap-1.5 mt-1">
        <TrendingUp v-if="isUp" class="w-3.5 h-3.5 text-green-400" />
        <TrendingDown v-else class="w-3.5 h-3.5 text-red-400" />
        <span :class="['text-sm font-display font-600', isUp ? 'text-green-400' : 'text-red-400']">
          {{ isUp ? '+' : '' }}{{ metal.changePercent.toFixed(2) }}%
        </span>
        <span class="text-slate-500 text-xs">today</span>
      </div>
    </div>

    <!-- AI Forecast -->
    <div class="bg-slate-800/60 rounded-xl p-3 mb-4 border border-slate-700/50">
      <div class="flex items-center justify-between">
        <span class="text-xs font-display font-600 text-slate-400 uppercase tracking-wider">AI Forecast</span>
        <span class="text-xs" :class="confidenceColor[forecastConfidence]">
          {{ confidenceIcon[forecastConfidence] }} {{ forecastConfidence }} confidence
        </span>
      </div>
      <div class="mt-2 flex items-center gap-2">
        <TrendingUp v-if="forecastDirection === 'up'" class="w-4 h-4 text-green-400" />
        <TrendingDown v-else class="w-4 h-4 text-red-400" />
        <span class="font-display font-700 text-slate-200">
          {{ formatPrice(metal.forecast?.tomorrow?.price || metal.currentPrice) }}
        </span>
        <span :class="['text-xs font-display', forecastDirection === 'up' ? 'text-green-400' : 'text-red-400']">
          {{ forecastDirection === 'up' ? '+' : '' }}{{ metal.forecast?.tomorrow?.change?.toFixed(2) }}%
        </span>
      </div>
    </div>

    <!-- Footer -->
    <div class="flex items-center justify-between">
      <div class="flex items-center gap-1">
        <span :class="['badge', metal.category === 'precious' ? 'badge-neutral' : 'bg-blue-500/20 text-blue-400 border-blue-500/30']">
          {{ metal.category }}
        </span>
      </div>
      <div class="flex items-center gap-1 text-xs text-slate-500 group-hover:text-gold-400 transition-colors font-display font-600">
        Details
        <ArrowRight class="w-3.5 h-3.5" />
      </div>
    </div>
  </div>
</template>
