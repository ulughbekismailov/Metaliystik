<template>
  <div class="flex flex-col items-center justify-center py-16 text-center">
    <div class="w-16 h-16 rounded-2xl bg-surface-100 dark:bg-surface-800 flex items-center justify-center mb-4 text-3xl">
      {{ icon }}
    </div>
    <h3 class="font-display font-semibold text-surface-900 dark:text-surface-100 mb-2">{{ title }}</h3>
    <p class="text-sm text-surface-500 max-w-sm mb-6">{{ description }}</p>
    <slot />
  </div>
</template>
<script setup>
defineProps({
  icon: { type: String, default: '📭' },
  title: { type: String, default: 'Nothing here yet' },
  description: { type: String, default: '' }
})
</script>
