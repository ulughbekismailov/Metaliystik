<template>
  <div class="card p-5">
    <div class="flex items-center justify-between mb-5">
      <h3 class="font-display font-semibold text-surface-900 dark:text-surface-100">Price History</h3>
      <div class="flex gap-1 bg-surface-100 dark:bg-surface-800 rounded-lg p-1">
        <button v-for="p in periods" :key="p.value" @click="activePeriod = p.value"
          :class="['px-3 py-1 text-xs font-medium rounded-md transition-all', activePeriod === p.value ? 'bg-white dark:bg-surface-700 text-surface-900 dark:text-surface-100 shadow-sm' : 'text-surface-500 hover:text-surface-700 dark:hover:text-surface-300']">
          {{ p.label }}
        </button>
      </div>
    </div>
    <div class="h-48 relative">
      <Line v-if="chartData" :data="chartData" :options="chartOptions" />
      <div v-else class="skeleton h-full w-full"></div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { Line } from 'vue-chartjs'
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Filler } from 'chart.js'
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Filler)

const props = defineProps({
  historicalData: { type: Object, default: null },
  color: { type: String, default: '#22c55e' },
  metalName: { type: String, default: '' }
})

const periods = [
  { label: '7D', value: '7d' },
  { label: '30D', value: '30d' },
  { label: '90D', value: '90d' },
]
const activePeriod = ref('30d')

const chartData = computed(() => {
  if (!props.historicalData) return null
  const data = props.historicalData[activePeriod.value] || []
  const isUp = data.length > 1 && data[data.length - 1].price >= data[0].price
  const c = isUp ? '#22c55e' : '#f87171'
  return {
    labels: data.map(d => d.date),
    datasets: [{
      label: props.metalName,
      data: data.map(d => d.price),
      borderColor: c,
      backgroundColor: `${c}15`,
      borderWidth: 2,
      pointRadius: 0,
      pointHoverRadius: 4,
      fill: true,
      tension: 0.4
    }]
  }
})

const chartOptions = {
  responsive: true, maintainAspectRatio: false,
  plugins: { legend: { display: false }, tooltip: { mode: 'index', intersect: false,
    callbacks: { label: (ctx) => ` $${ctx.parsed.y.toLocaleString('en-US', { minimumFractionDigits: 2 })}` }
  }},
  scales: {
    x: { grid: { display: false }, ticks: { maxTicksLimit: 6, font: { size: 11 }, color: '#94a3b8' }, border: { display: false } },
    y: { grid: { color: 'rgba(148,163,184,0.1)' }, ticks: { font: { size: 11 }, color: '#94a3b8', callback: (v) => `$${v.toLocaleString()}` }, border: { display: false } }
  },
  interaction: { mode: 'nearest', axis: 'x', intersect: false }
}
</script>
