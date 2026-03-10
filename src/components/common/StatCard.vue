<template>
  <div class="card p-5">
    <div class="flex items-start justify-between mb-3">
      <div :class="['w-10 h-10 rounded-xl flex items-center justify-center text-xl', iconBg]">{{ icon }}</div>
      <span :class="['badge text-xs', trend === 'up' ? 'badge-green' : trend === 'down' ? 'badge-red' : 'badge-gray']">
        {{ trendLabel }}
      </span>
    </div>
    <p class="text-2xl font-display font-bold text-surface-900 dark:text-surface-100 mb-1">{{ value }}</p>
    <p class="text-sm text-surface-500">{{ label }}</p>
  </div>
</template>
<script setup>
defineProps({
  icon: String, iconBg: { type: String, default: 'bg-primary-100 dark:bg-primary-900/30' },
  value: [String, Number], label: String,
  trend: String, trendLabel: String
})
</script>
