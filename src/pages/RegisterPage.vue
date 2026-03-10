<template>
  <div class="min-h-screen bg-surface-950 flex items-center justify-center p-4">
    <div class="absolute inset-0 overflow-hidden pointer-events-none">
      <div class="absolute top-1/3 right-1/4 w-64 h-64 bg-gold-500/10 rounded-full blur-3xl"></div>
    </div>
    <div class="w-full max-w-md relative">
      <div class="text-center mb-8">
        <router-link to="/" class="inline-flex items-center gap-2 mb-6">
          <div class="w-9 h-9 rounded-xl bg-primary-600 flex items-center justify-center">
            <span class="font-display font-bold text-white">M</span>
          </div>
          <span class="font-display font-bold text-xl text-white">Metalytics</span>
        </router-link>
        <h1 class="font-display text-3xl font-bold text-white mb-2">Create account</h1>
        <p class="text-surface-400">Start your free metal intelligence journey</p>
      </div>
      <div class="card p-8 bg-surface-900 border-surface-800">
        <form @submit.prevent="handleRegister" class="space-y-5">
          <div>
            <label class="label text-surface-300">Full name</label>
            <input v-model="form.name" type="text" class="input" placeholder="Alex Johnson" required />
          </div>
          <div>
            <label class="label text-surface-300">Email address</label>
            <input v-model="form.email" type="email" class="input" placeholder="you@example.com" required />
          </div>
          <div>
            <label class="label text-surface-300">Password</label>
            <input v-model="form.password" type="password" class="input" placeholder="Min. 8 characters" required minlength="6" />
          </div>
          <div v-if="authStore.error" class="p-3 rounded-lg bg-red-900/30 border border-red-800 text-red-400 text-sm">{{ authStore.error }}</div>
          <button type="submit" class="btn-primary w-full btn-lg" :disabled="authStore.loading">
            <span v-if="authStore.loading">Creating account...</span>
            <span v-else>Create account →</span>
          </button>
        </form>
        <div class="mt-6 pt-6 border-t border-surface-800 text-center">
          <p class="text-sm text-surface-400">Already have an account?
            <router-link to="/login" class="text-primary-400 hover:text-primary-300 font-medium">Sign in</router-link>
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()
const form = reactive({ name: '', email: '', password: '' })

const handleRegister = async () => {
  try {
    await authStore.register(form.name, form.email, form.password)
    router.push('/dashboard')
  } catch {}
}
</script>
