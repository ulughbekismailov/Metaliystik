<script setup>
import { ref, computed } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useSettingsStore } from '@/stores/settings'
import {
  LayoutDashboard, TrendingUp, Bell, Settings, User,
  ShieldCheck, LogOut, Menu, X, ChevronRight, Sun, Moon,
  Zap, BarChart3
} from 'lucide-vue-next'

const authStore = useAuthStore()
const settingsStore = useSettingsStore()
const route = useRoute()
const sidebarOpen = ref(false)

const navItems = computed(() => [
  { name: 'Dashboard', to: '/dashboard', icon: LayoutDashboard },
  { name: 'Metals', to: '/metals', icon: TrendingUp },
  { name: 'Alerts', to: '/alerts', icon: Bell, badge: authStore.user?.alertCount || null },
  { name: 'Settings', to: '/settings', icon: Settings },
  { name: 'Profile', to: '/profile', icon: User },
  ...(authStore.isAdmin ? [{ name: 'Admin', to: '/admin', icon: ShieldCheck }] : []),
])

const isActive = (path) => route.path === path || route.path.startsWith(path + '/')

function toggleTheme() {
  settingsStore.setTheme(settingsStore.theme === 'dark' ? 'light' : 'dark')
}
</script>

<template>
  <div class="min-h-screen bg-slate-950 flex">
    <!-- Sidebar -->
    <aside
      :class="[
        'fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 border-r border-slate-800 flex flex-col',
        'transition-transform duration-300 ease-in-out',
        sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0',
      ]"
    >
      <!-- Logo -->
      <div class="flex items-center gap-3 px-6 py-5 border-b border-slate-800">
        <div class="w-9 h-9 rounded-xl bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center shadow-glow-gold">
          <BarChart3 class="w-5 h-5 text-slate-950" />
        </div>
        <span class="font-display font-800 text-lg text-slate-100 tracking-tight">Metalytics</span>
      </div>

      <!-- Nav -->
      <nav class="flex-1 px-3 py-4 space-y-1 overflow-y-auto scrollbar-thin">
        <RouterLink
          v-for="item in navItems"
          :key="item.name"
          :to="item.to"
          :class="['nav-link', isActive(item.to) ? 'active' : '']"
          @click="sidebarOpen = false"
        >
          <component :is="item.icon" class="w-4.5 h-4.5 flex-shrink-0" />
          <span class="flex-1">{{ item.name }}</span>
          <span v-if="item.badge" class="badge bg-gold-500/20 text-gold-400 border-gold-500/30 text-xs">{{ item.badge }}</span>
        </RouterLink>

        <!-- Divider -->
        <div class="my-3 divider" />

        <!-- Theme toggle -->
        <button
          class="nav-link w-full"
          @click="toggleTheme"
        >
          <Sun v-if="settingsStore.theme === 'dark'" class="w-4.5 h-4.5" />
          <Moon v-else class="w-4.5 h-4.5" />
          <span>{{ settingsStore.theme === 'dark' ? 'Light Mode' : 'Dark Mode' }}</span>
        </button>

        <!-- Logout -->
        <button
          class="nav-link w-full text-red-400 hover:text-red-300 hover:bg-red-500/10"
          @click="authStore.logout"
        >
          <LogOut class="w-4.5 h-4.5" />
          <span>Log Out</span>
        </button>
      </nav>

      <!-- User info -->
      <div class="px-4 py-4 border-t border-slate-800">
        <RouterLink to="/profile" class="flex items-center gap-3 p-2 rounded-xl hover:bg-slate-800 transition-colors">
          <div class="w-8 h-8 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center text-slate-950 font-display font-700 text-xs">
            {{ authStore.userInitials }}
          </div>
          <div class="flex-1 min-w-0">
            <p class="text-sm font-display font-600 text-slate-200 truncate">{{ authStore.user?.name }}</p>
            <p class="text-xs text-slate-500 truncate">{{ authStore.user?.email }}</p>
          </div>
          <ChevronRight class="w-3.5 h-3.5 text-slate-600" />
        </RouterLink>
      </div>
    </aside>

    <!-- Mobile overlay -->
    <Transition name="fade">
      <div
        v-if="sidebarOpen"
        class="fixed inset-0 z-40 bg-slate-950/80 backdrop-blur-sm lg:hidden"
        @click="sidebarOpen = false"
      />
    </Transition>

    <!-- Main content -->
    <div class="flex-1 lg:ml-64 flex flex-col min-h-screen">
      <!-- Top bar (mobile) -->
      <header class="lg:hidden sticky top-0 z-30 bg-slate-900/90 border-b border-slate-800 backdrop-blur-md px-4 py-3 flex items-center gap-3">
        <button
          class="p-2 rounded-lg hover:bg-slate-800 transition-colors text-slate-400"
          @click="sidebarOpen = !sidebarOpen"
        >
          <Menu v-if="!sidebarOpen" class="w-5 h-5" />
          <X v-else class="w-5 h-5" />
        </button>
        <div class="flex items-center gap-2">
          <div class="w-7 h-7 rounded-lg bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center">
            <BarChart3 class="w-4 h-4 text-slate-950" />
          </div>
          <span class="font-display font-700 text-slate-100">Metalytics</span>
        </div>
      </header>

      <!-- Page content -->
      <main class="flex-1 p-4 md:p-6 lg:p-8">
        <slot />
      </main>
    </div>
  </div>
</template>
