<template>
  <div class="animate-pulse space-y-4">
    <div v-for="i in lines" :key="i" :class="['skeleton h-4 rounded', i === 1 ? 'w-3/4' : i % 3 === 0 ? 'w-1/2' : 'w-full']"></div>
  </div>
</template>
<script setup>
defineProps({ lines: { type: Number, default: 3 } })
</script>
