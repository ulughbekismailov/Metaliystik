<template>
  <aside :class="['fixed left-0 top-0 h-full z-40 flex flex-col transition-all duration-300', isOpen ? 'w-64' : 'w-16', 'bg-surface-900 dark:bg-surface-950 border-r border-surface-800']">
    <div class="flex items-center gap-3 px-4 py-5 border-b border-surface-800 min-h-[72px]">
      <div class="w-8 h-8 rounded-lg bg-primary-600 flex items-center justify-center flex-shrink-0">
        <span class="font-display font-bold text-white text-sm">M</span>
      </div>
      <span v-if="isOpen" class="font-display font-bold text-white text-lg whitespace-nowrap">Metalytics</span>
    </div>
    <nav class="flex-1 px-2 py-4 space-y-1 overflow-y-auto">
      <router-link v-for="item in navItems" :key="item.name" :to="item.to"
        :class="['flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group relative',
          isActive(item.to) ? 'bg-primary-600 text-white' : 'text-surface-400 hover:bg-surface-800 hover:text-surface-100']">
        <component :is="item.icon" class="w-5 h-5 flex-shrink-0" />
        <span v-if="isOpen" class="text-sm font-medium whitespace-nowrap">{{ item.label }}</span>
        <span v-if="!isOpen" class="absolute left-full ml-3 px-2.5 py-1.5 bg-surface-800 text-surface-100 text-xs rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50 transition-opacity shadow-lg">{{ item.label }}</span>
      </router-link>
      <div v-if="authStore.isAdmin" class="pt-2 mt-2 border-t border-surface-800">
        <router-link to="/admin" :class="['flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group relative', isActive('/admin') ? 'bg-gold-500 text-white' : 'text-surface-400 hover:bg-surface-800 hover:text-surface-100']">
          <ShieldCheckIcon class="w-5 h-5 flex-shrink-0" />
          <span v-if="isOpen" class="text-sm font-medium">Admin Panel</span>
          <span v-if="!isOpen" class="absolute left-full ml-3 px-2.5 py-1.5 bg-surface-800 text-surface-100 text-xs rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50">Admin Panel</span>
        </router-link>
      </div>
    </nav>
    <div class="border-t border-surface-800 p-2 space-y-1">
      <router-link to="/profile" class="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-surface-800 transition-colors">
        <div class="w-8 h-8 rounded-full bg-primary-600/30 border border-primary-500/40 flex items-center justify-center flex-shrink-0">
          <span class="text-primary-400 text-xs font-bold">{{ authStore.userInitials }}</span>
        </div>
        <div v-if="isOpen" class="flex-1 min-w-0">
          <p class="text-sm font-medium text-surface-100 truncate">{{ authStore.user?.name }}</p>
          <p class="text-xs text-surface-500 truncate">{{ authStore.user?.email }}</p>
        </div>
      </router-link>
      <button @click="isOpen = !isOpen" class="flex w-full items-center gap-3 px-3 py-2 rounded-xl hover:bg-surface-800 text-surface-500 hover:text-surface-300 transition-colors">
        <ChevronDoubleLeftIcon :class="['w-5 h-5 flex-shrink-0 transition-transform duration-300', !isOpen ? 'rotate-180' : '']"/>
        <span v-if="isOpen" class="text-xs">Collapse</span>
      </button>
    </div>
  </aside>
</template>

<script setup>
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { ChartBarIcon, BellIcon, CogIcon, ChevronDoubleLeftIcon, ShieldCheckIcon, Squares2X2Icon } from '@heroicons/vue/24/outline'

const authStore = useAuthStore()
const route = useRoute()
const isOpen = ref(true)
const isActive = (path) => route.path === path || (path.length > 1 && route.path.startsWith(path))
const navItems = [
  { name: 'dashboard', to: '/dashboard', label: 'Dashboard', icon: Squares2X2Icon },
  { name: 'metals', to: '/metals', label: 'Metals', icon: ChartBarIcon },
  { name: 'alerts', to: '/alerts', label: 'Alerts', icon: BellIcon },
  { name: 'settings', to: '/settings', label: 'Settings', icon: CogIcon },
]
</script>
