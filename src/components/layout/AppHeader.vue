<template>
  <header class="h-[72px] flex items-center justify-between px-6 border-b border-surface-200 dark:border-surface-800 bg-white dark:bg-surface-900 sticky top-0 z-30">
    <div class="flex items-center gap-3">
      <slot name="title">
        <h1 class="font-display text-lg font-semibold text-surface-900 dark:text-surface-100">{{ title }}</h1>
      </slot>
    </div>
    <div class="flex items-center gap-2">
      <button @click="settingsStore.setTheme(isDark ? 'light' : 'dark')"
        class="w-9 h-9 rounded-lg hover:bg-surface-100 dark:hover:bg-surface-800 flex items-center justify-center text-surface-500 transition-colors">
        <SunIcon v-if="isDark" class="w-5 h-5" />
        <MoonIcon v-else class="w-5 h-5" />
      </button>
      <button class="w-9 h-9 rounded-lg hover:bg-surface-100 dark:hover:bg-surface-800 flex items-center justify-center text-surface-500 transition-colors relative">
        <BellIcon class="w-5 h-5" />
        <span class="absolute top-1.5 right-1.5 w-2 h-2 bg-primary-500 rounded-full"></span>
      </button>
      <button @click="handleLogout" class="btn-ghost btn-sm">
        <ArrowRightOnRectangleIcon class="w-4 h-4" />
        <span class="hidden sm:inline">Logout</span>
      </button>
    </div>
  </header>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useSettingsStore } from '@/stores/settings'
import { SunIcon, MoonIcon, BellIcon, ArrowRightOnRectangleIcon } from '@heroicons/vue/24/outline'

defineProps({ title: { type: String, default: '' } })

const router = useRouter()
const authStore = useAuthStore()
const settingsStore = useSettingsStore()
const isDark = computed(() => document.documentElement.classList.contains('dark'))

const handleLogout = () => {
  authStore.logout()
  router.push('/login')
}
</script>
