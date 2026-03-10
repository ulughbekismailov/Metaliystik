<template>
  <div class="card p-5">
    <div class="flex items-center justify-between mb-3">
      <span class="text-2xl">{{ icon }}</span>
      <span :class="['badge', trend > 0 ? 'badge-green' : 'badge-red']">{{ trend > 0 ? '+' : '' }}{{ trend }}%</span>
    </div>
    <p class="text-3xl font-display font-bold text-surface-900 dark:text-surface-100 mb-1">{{ value }}</p>
    <p class="text-sm text-surface-500">{{ label }}</p>
  </div>
</template>
<script setup>
defineProps({ icon: String, value: [String, Number], label: String, trend: Number })
</script>
