<script setup>
import { ref, onMounted, onUnmounted, watch, computed } from 'vue'
import { Chart, registerables } from 'chart.js'

Chart.register(...registerables)

const props = defineProps({
  data: { type: Array, default: () => [] },
  color: { type: String, default: '#f59e0b' },
  range: { type: String, default: '30d' },
  height: { type: Number, default: 280 },
  compact: { type: Boolean, default: false },
})

const canvasRef = ref(null)
let chartInstance = null

const isPositive = computed(() => {
  if (props.data.length < 2) return true
  return props.data[props.data.length - 1]?.price >= props.data[0]?.price
})

const lineColor = computed(() => isPositive.value ? '#22c55e' : '#ef4444')

function buildChart() {
  if (!canvasRef.value || !props.data.length) return

  if (chartInstance) {
    chartInstance.destroy()
  }

  const ctx = canvasRef.value.getContext('2d')
  const labels = props.data.map(d => d.date)
  const prices = props.data.map(d => d.price)

  const gradient = ctx.createLinearGradient(0, 0, 0, props.height)
  gradient.addColorStop(0, isPositive.value ? 'rgba(34, 197, 94, 0.15)' : 'rgba(239, 68, 68, 0.15)')
  gradient.addColorStop(1, 'rgba(0, 0, 0, 0)')

  chartInstance = new Chart(ctx, {
    type: 'line',
    data: {
      labels,
      datasets: [{
        data: prices,
        borderColor: lineColor.value,
        backgroundColor: gradient,
        borderWidth: 2,
        tension: 0.4,
        fill: true,
        pointRadius: props.compact ? 0 : 3,
        pointHoverRadius: props.compact ? 4 : 6,
        pointBackgroundColor: lineColor.value,
        pointBorderColor: '#0f172a',
        pointBorderWidth: 2,
      }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { intersect: false, mode: 'index' },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: '#1e293b',
          borderColor: '#334155',
          borderWidth: 1,
          titleColor: '#94a3b8',
          bodyColor: '#f1f5f9',
          titleFont: { family: 'DM Sans', size: 11 },
          bodyFont: { family: 'Syne', size: 13, weight: '700' },
          padding: 12,
          displayColors: false,
          callbacks: {
            label: (ctx) => `$${ctx.raw.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
          },
        },
      },
      scales: {
        x: {
          grid: { color: 'rgba(51, 65, 85, 0.3)', drawTicks: false },
          border: { display: false },
          ticks: {
            color: '#475569',
            font: { family: 'DM Sans', size: 10 },
            maxTicksLimit: props.compact ? 4 : 8,
            maxRotation: 0,
          },
          display: !props.compact,
        },
        y: {
          grid: { color: 'rgba(51, 65, 85, 0.3)', drawTicks: false },
          border: { display: false },
          ticks: {
            color: '#475569',
            font: { family: 'DM Sans', size: 10 },
            callback: (val) => `$${val.toLocaleString()}`,
          },
          display: !props.compact,
          position: 'right',
        },
      },
    },
  })
}

onMounted(() => buildChart())
onUnmounted(() => chartInstance?.destroy())
watch(() => [props.data, props.range], () => buildChart(), { deep: true })
</script>

<template>
  <div :style="{ height: height + 'px' }">
    <canvas ref="canvasRef" />
  </div>
</template>
