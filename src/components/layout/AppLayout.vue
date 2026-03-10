<template>
  <div class="flex min-h-screen bg-surface-50 dark:bg-surface-950">
    <AppSidebar />
    <div :class="['flex-1 flex flex-col transition-all duration-300', sidebarOpen ? 'ml-64' : 'ml-16']" style="min-width:0">
      <AppHeader :title="title" />
      <main class="flex-1 p-6 overflow-auto">
        <slot />
      </main>
    </div>
  </div>
</template>

<script setup>
import AppSidebar from './AppSidebar.vue'
import AppHeader from './AppHeader.vue'

defineProps({
  title: { type: String, default: '' },
  sidebarOpen: { type: Boolean, default: true }
})
</script>
