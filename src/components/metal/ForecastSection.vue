<template>
  <div class="card p-5">
    <div class="flex items-center gap-2 mb-5">
      <span class="text-xl">🤖</span>
      <h3 class="font-display font-semibold text-surface-900 dark:text-surface-100">AI Price Forecast</h3>
      <span :class="['badge ml-auto', confidenceBadge]">{{ metal?.forecast?.confidence }} confidence</span>
    </div>
    <div class="grid grid-cols-3 gap-3">
      <div v-for="item in forecastItems" :key="item.label"
        class="bg-surface-50 dark:bg-surface-800 rounded-xl p-4 text-center">
        <p class="text-xs text-surface-400 mb-2 font-medium">{{ item.label }}</p>
        <p class="text-lg font-display font-bold font-mono mb-1" :class="trendColor">{{ formatPrice(item.value) }}</p>
        <p class="text-xs" :class="trendColor">
          {{ item.change >= 0 ? '+' : '' }}{{ item.change.toFixed(1) }}%
        </p>
      </div>
    </div>
    <div class="mt-4 p-3 rounded-xl bg-primary-50 dark:bg-primary-900/20 border border-primary-100 dark:border-primary-800">
      <p class="text-xs text-primary-700 dark:text-primary-400">
        {{ confidenceIcon(metal?.forecast?.confidence) }} AI forecast based on historical patterns, market sentiment, and macroeconomic indicators. Not financial advice.
      </p>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { formatPrice, confidenceIcon } from '@/utils/formatters'

const props = defineProps({ metal: { type: Object, default: null } })

const trendColor = computed(() => props.metal?.forecast?.trend === 'up' ? 'text-primary-500' : 'text-red-400')
const confidenceBadge = computed(() => {
  const map = { high: 'badge-green', medium: 'badge-gold', low: 'badge-red' }
  return map[props.metal?.forecast?.confidence] || 'badge-gray'
})
const forecastItems = computed(() => {
  if (!props.metal) return []
  const cur = props.metal.currentPrice
  const f = props.metal.forecast
  return [
    { label: 'Tomorrow', value: f.tomorrow, change: ((f.tomorrow - cur) / cur) * 100 },
    { label: '3 Days', value: f.threeDays, change: ((f.threeDays - cur) / cur) * 100 },
    { label: '1 Week', value: f.week, change: ((f.week - cur) / cur) * 100 },
  ]
})
</script>
