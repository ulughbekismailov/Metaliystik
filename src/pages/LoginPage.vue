<template>
  <div class="min-h-screen bg-surface-950 flex items-center justify-center p-4">
    <div class="absolute inset-0 overflow-hidden pointer-events-none">
      <div class="absolute top-1/3 left-1/4 w-64 h-64 bg-primary-600/10 rounded-full blur-3xl"></div>
    </div>
    <div class="w-full max-w-md relative">
      <div class="text-center mb-8">
        <router-link to="/" class="inline-flex items-center gap-2 mb-6">
          <div class="w-9 h-9 rounded-xl bg-primary-600 flex items-center justify-center">
            <span class="font-display font-bold text-white">M</span>
          </div>
          <span class="font-display font-bold text-xl text-white">Metalytics</span>
        </router-link>
        <h1 class="font-display text-3xl font-bold text-white mb-2">Welcome back</h1>
        <p class="text-surface-400">Sign in to your account</p>
      </div>
      <div class="card p-8 bg-surface-900 border-surface-800">
        <form @submit.prevent="handleLogin" class="space-y-5">
          <div>
            <label class="label text-surface-300">Email address</label>
            <input v-model="form.email" type="email" class="input" placeholder="you@example.com" required autocomplete="email" />
          </div>
          <div>
            <div class="flex justify-between items-center mb-1.5">
              <label class="label mb-0 text-surface-300">Password</label>
              <a href="#" class="text-xs text-primary-400 hover:text-primary-300">Forgot password?</a>
            </div>
            <input v-model="form.password" :type="showPass ? 'text' : 'password'" class="input" placeholder="••••••••" required autocomplete="current-password" />
          </div>
          <div v-if="authStore.error" class="p-3 rounded-lg bg-red-900/30 border border-red-800 text-red-400 text-sm">
            {{ authStore.error }}
          </div>
          <button type="submit" class="btn-primary w-full btn-lg" :disabled="authStore.loading">
            <span v-if="authStore.loading" class="flex items-center gap-2"><span class="animate-spin">⏳</span> Signing in...</span>
            <span v-else>Sign in →</span>
          </button>
        </form>
        <div class="mt-6 pt-6 border-t border-surface-800 text-center">
          <p class="text-sm text-surface-400">Don't have an account?
            <router-link to="/register" class="text-primary-400 hover:text-primary-300 font-medium">Sign up free</router-link>
          </p>
        </div>
        <div class="mt-4 p-3 rounded-lg bg-surface-800/50 text-xs text-surface-500 text-center">
          💡 Demo: use any email/password. Use <span class="text-gold-400">admin@demo.com</span> for admin access.
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()
const showPass = ref(false)
const form = reactive({ email: '', password: '' })

const handleLogin = async () => {
  try {
    await authStore.login(form.email, form.password)
    router.push(route.query.redirect || '/dashboard')
  } catch {}
}
</script>
