<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { BarChart3, Eye, EyeOff } from 'lucide-vue-next'

const authStore = useAuthStore()
const name = ref('')
const email = ref('')
const password = ref('')
const showPassword = ref(false)
const error = ref('')

async function handleRegister() {
  error.value = ''
  if (password.value.length < 8) {
    error.value = 'Password must be at least 8 characters'
    return
  }
  try {
    await authStore.register(name.value, email.value, password.value)
  } catch {
    error.value = 'Registration failed. Please try again.'
  }
}
</script>

<template>
  <div class="min-h-screen bg-slate-950 bg-grid flex items-center justify-center p-6">
    <div class="w-full max-w-sm">
      <RouterLink to="/" class="flex items-center gap-2 mb-10 justify-center">
        <div class="w-9 h-9 rounded-xl bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center shadow-glow-gold">
          <BarChart3 class="w-5 h-5 text-slate-950" />
        </div>
        <span class="font-display font-800 text-xl text-slate-100">Metalytics</span>
      </RouterLink>

      <h1 class="font-display font-800 text-2xl text-slate-100 mb-1">Create your account</h1>
      <p class="text-slate-400 text-sm mb-8">Start predicting metal prices with AI</p>

      <form @submit.prevent="handleRegister" class="space-y-4">
        <div>
          <label class="label">Full Name</label>
          <input v-model="name" type="text" placeholder="Alex Johnson" required class="input-field" />
        </div>

        <div>
          <label class="label">Email</label>
          <input v-model="email" type="email" placeholder="you@example.com" required class="input-field" />
        </div>

        <div>
          <label class="label">Password</label>
          <div class="relative">
            <input
              v-model="password"
              :type="showPassword ? 'text' : 'password'"
              placeholder="Min. 8 characters"
              required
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

        <div v-if="error" class="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">{{ error }}</div>

        <button type="submit" :disabled="authStore.loading" class="btn-primary w-full justify-center py-3">
          {{ authStore.loading ? 'Creating account...' : 'Create Account' }}
        </button>

        <p class="text-xs text-slate-500 text-center">
          By signing up you agree to our Terms of Service.
        </p>
      </form>

      <p class="text-center text-sm text-slate-500 mt-6">
        Already have an account?
        <RouterLink to="/login" class="text-gold-400 hover:text-gold-300 font-display font-600 ml-1">
          Sign in
        </RouterLink>
      </p>
    </div>
  </div>
</template>
