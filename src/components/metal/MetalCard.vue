<template>
  <router-link :to="`/metal/${metal.id}`" class="card-hover block p-5 group animate-fade-in">
    <div class="flex items-start justify-between mb-4">
      <div class="flex items-center gap-3">
        <div :class="['w-11 h-11 rounded-xl bg-gradient-to-br flex items-center justify-center text-2xl flex-shrink-0', metal.bgColor]">
          {{ metal.icon }}
        </div>
        <div>
          <p class="font-display font-semibold text-surface-900 dark:text-surface-100">{{ metal.name }}</p>
          <p class="text-xs text-surface-400 font-mono">{{ metal.symbol }}</p>
        </div>
      </div>
      <button @click.prevent="toggleFav" :class="['w-8 h-8 rounded-lg flex items-center justify-center transition-colors', metal.isFavorite ? 'text-gold-500 bg-gold-100 dark:bg-gold-900/30' : 'text-surface-300 hover:text-gold-400 hover:bg-gold-50 dark:hover:bg-gold-900/20']">
        <StarIcon class="w-4 h-4" :fill="metal.isFavorite ? 'currentColor' : 'none'" />
      </button>
    </div>
    <div class="mb-4">
      <p class="text-2xl font-display font-bold text-surface-900 dark:text-surface-100 mb-1">{{ formatPrice(metal.currentPrice) }}</p>
      <div class="flex items-center gap-2">
        <span :class="['badge text-xs', isPos ? 'badge-green' : 'badge-red']">
          {{ isPos ? '▲' : '▼' }} {{ formatPercent(metal.changePercent) }}
        </span>
        <span class="text-xs text-surface-400">{{ formatChange(metal.change) }} today</span>
      </div>
    </div>
    <div class="divider mb-4"></div>
    <div>
      <p class="text-xs text-surface-400 mb-2 font-medium uppercase tracking-wider">AI Forecast</p>
      <div class="flex items-center justify-between text-xs">
        <div class="text-center">
          <p class="text-surface-400 mb-0.5">Tomorrow</p>
          <p class="font-semibold font-mono" :class="metal.forecast.trend === 'up' ? 'text-primary-500' : 'text-red-400'">
            {{ formatPrice(metal.forecast.tomorrow) }}
          </p>
        </div>
        <div class="text-center">
          <p class="text-surface-400 mb-0.5">3 Days</p>
          <p class="font-semibold font-mono" :class="metal.forecast.trend === 'up' ? 'text-primary-500' : 'text-red-400'">
            {{ formatPrice(metal.forecast.threeDays) }}
          </p>
        </div>
        <div class="text-center">
          <p class="text-surface-400 mb-0.5">1 Week</p>
          <p class="font-semibold font-mono" :class="metal.forecast.trend === 'up' ? 'text-primary-500' : 'text-red-400'">
            {{ formatPrice(metal.forecast.week) }}
          </p>
        </div>
        <div class="text-center">
          <p class="text-surface-400 mb-0.5">Confidence</p>
          <p class="font-semibold">{{ confidenceIcon(metal.forecast.confidence) }}</p>
        </div>
      </div>
    </div>
  </router-link>
</template>

<script setup>
import { computed } from 'vue'
import { StarIcon } from '@heroicons/vue/24/outline'
import { useMetalsStore } from '@/stores/metals'
import { formatPrice, formatPercent, formatChange, isPositive, confidenceIcon } from '@/utils/formatters'

const props = defineProps({ metal: { type: Object, required: true } })
const metalsStore = useMetalsStore()
const isPos = computed(() => isPositive(props.metal.changePercent))
const toggleFav = () => metalsStore.toggleFavorite(props.metal.id)
</script>
