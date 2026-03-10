<script setup>
import { RouterLink } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { BarChart3 } from 'lucide-vue-next'

const authStore = useAuthStore()
</script>

<template>
  <div class="min-h-screen bg-slate-950">
    <!-- Public Navbar -->
    <nav class="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800/50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <RouterLink to="/" class="flex items-center gap-2.5">
          <div class="w-8 h-8 rounded-xl bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center shadow-glow-gold">
            <BarChart3 class="w-4.5 h-4.5 text-slate-950" />
          </div>
          <span class="font-display font-800 text-lg text-slate-100">Metalytics</span>
        </RouterLink>

        <div class="flex items-center gap-3">
          <RouterLink to="/metals" class="text-sm font-display font-500 text-slate-400 hover:text-slate-100 transition-colors">
            Markets
          </RouterLink>
          <template v-if="authStore.isAuthenticated">
            <RouterLink to="/dashboard" class="btn-primary">
              Dashboard
            </RouterLink>
          </template>
          <template v-else>
            <RouterLink to="/login" class="btn-ghost text-sm">
              Log In
            </RouterLink>
            <RouterLink to="/register" class="btn-primary text-sm">
              Get Started
            </RouterLink>
          </template>
        </div>
      </div>
    </nav>

    <main class="pt-16">
      <slot />
    </main>
  </div>
</template>
