<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { BarChart3, Eye, EyeOff, Zap } from 'lucide-vue-next'

const authStore = useAuthStore()
const email = ref('')
const password = ref('')
const showPassword = ref(false)
const error = ref('')

async function handleLogin() {
  error.value = ''
  try {
    await authStore.login(email.value, password.value)
  } catch {
    error.value = 'Invalid email or password. Try demo@metalytics.io'
  }
}

function fillDemo() {
  email.value = 'demo@metalytics.io'
  password.value = 'demo1234'
}

function fillAdmin() {
  email.value = 'admin@metalytics.io'
  password.value = 'admin1234'
}
</script>

<template>
  <div class="min-h-screen bg-slate-950 bg-grid flex">
    <!-- Left panel – branding -->
    <div class="hidden lg:flex lg:w-1/2 flex-col justify-between p-12 border-r border-slate-800 relative overflow-hidden">
      <div class="absolute top-1/3 left-1/4 w-80 h-80 bg-gold-500/5 rounded-full blur-3xl" />
      <div class="absolute bottom-1/4 right-1/4 w-64 h-64 bg-blue-500/4 rounded-full blur-3xl" />

      <RouterLink to="/" class="flex items-center gap-3 relative">
        <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center shadow-glow-gold">
          <BarChart3 class="w-5.5 h-5.5 text-slate-950" />
        </div>
        <span class="font-display font-800 text-xl text-slate-100">Metalytics</span>
      </RouterLink>

      <div class="relative">
        <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/20 text-gold-400 text-xs font-display font-600 mb-6">
          <Zap class="w-3.5 h-3.5" />
          AI-Powered Intelligence
        </div>
        <h2 class="font-display font-800 text-4xl text-slate-100 leading-tight mb-4">
          Your personal<br />
          <span class="text-gradient-gold">metal market</span><br />
          intelligence hub
        </h2>
        <p class="text-slate-400 font-body text-base leading-relaxed">
          Real-time prices, AI forecasts, and smart alerts for gold, silver, copper and more.
        </p>
      </div>

      <div class="grid grid-cols-2 gap-4 relative">
        <div class="card-glass p-4">
          <div class="text-xs text-slate-500 mb-1 uppercase tracking-wider font-display">Gold / XAU</div>
          <div class="font-display font-700 text-xl text-slate-100">$2,034.50</div>
          <div class="text-xs text-green-400 font-display font-600 mt-0.5">↑ +0.81% today</div>
        </div>
        <div class="card-glass p-4">
          <div class="text-xs text-slate-500 mb-1 uppercase tracking-wider font-display">AI Forecast</div>
          <div class="font-display font-700 text-xl text-slate-100">$2,048</div>
          <div class="text-xs text-gold-400 font-display font-600 mt-0.5">High confidence ✅</div>
        </div>
      </div>
    </div>

    <!-- Right panel – form -->
    <div class="flex-1 flex items-center justify-center p-6">
      <div class="w-full max-w-sm">
        <!-- Mobile logo -->
        <RouterLink to="/" class="flex items-center gap-2 mb-8 lg:hidden">
          <div class="w-8 h-8 rounded-xl bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center">
            <BarChart3 class="w-4.5 h-4.5 text-slate-950" />
          </div>
          <span class="font-display font-800 text-lg text-slate-100">Metalytics</span>
        </RouterLink>

        <h1 class="font-display font-800 text-2xl text-slate-100 mb-1">Welcome back</h1>
        <p class="text-slate-400 text-sm mb-8">Sign in to your account</p>

        <!-- Demo buttons -->
        <div class="flex gap-2 mb-6">
          <button class="flex-1 py-2 text-xs font-display font-600 rounded-lg bg-slate-800 border border-slate-700 text-slate-300 hover:bg-slate-700 transition-colors" @click="fillDemo">
            Demo User
          </button>
          <button class="flex-1 py-2 text-xs font-display font-600 rounded-lg bg-gold-500/10 border border-gold-500/20 text-gold-400 hover:bg-gold-500/20 transition-colors" @click="fillAdmin">
            Admin Demo
          </button>
        </div>

        <form @submit.prevent="handleLogin" class="space-y-4">
          <div>
            <label class="label">Email</label>
            <input
              v-model="email"
              type="email"
              placeholder="you@example.com"
              required
              autocomplete="email"
              class="input-field"
            />
          </div>

          <div>
            <div class="flex items-center justify-between mb-2">
              <label class="label mb-0">Password</label>
              <button type="button" class="text-xs text-gold-400 hover:text-gold-300 font-display">Forgot?</button>
            </div>
            <div class="relative">
              <input
                v-model="password"
                :type="showPassword ? 'text' : 'password'"
                placeholder="••••••••"
                required
                autocomplete="current-password"
                class="input-field pr-12"
              />
              <button
                type="button"
                class="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
                @click="showPassword = !showPassword"
              >
                <Eye v-if="!showPassword" class="w-4 h-4" />
                <EyeOff v-else class="w-4 h-4" />
              </button>
            </div>
          </div>

          <div v-if="error" class="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm font-body">
            {{ error }}
          </div>

          <button
            type="submit"
            :disabled="authStore.loading"
            class="btn-primary w-full justify-center py-3"
          >
            {{ authStore.loading ? 'Signing in...' : 'Sign In' }}
          </button>
        </form>

        <p class="text-center text-sm text-slate-500 mt-6">
          Don't have an account?
          <RouterLink to="/register" class="text-gold-400 hover:text-gold-300 font-display font-600 ml-1">
            Sign up free
          </RouterLink>
        </p>
      </div>
    </div>
  </div>
</template>
