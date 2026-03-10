<script setup>
import { ref, computed } from 'vue'
import AppLayout from '@/layouts/AppLayout.vue'
import { useAuthStore } from '@/stores/auth'
import { User, Mail, Lock, Save } from 'lucide-vue-next'

const authStore = useAuthStore()

const nameForm = ref({ name: authStore.user?.name || '' })
const passwordForm = ref({ old: '', new: '', confirm: '' })
const passwordError = ref('')

async function saveProfile() {
  await authStore.updateProfile({ name: nameForm.value.name })
}

async function changePassword() {
  passwordError.value = ''
  if (passwordForm.value.new !== passwordForm.value.confirm) {
    passwordError.value = 'New passwords do not match'
    return
  }
  await authStore.changePassword(passwordForm.value.old, passwordForm.value.new)
  passwordForm.value = { old: '', new: '', confirm: '' }
}
</script>

<template>
  <AppLayout>
    <div class="max-w-2xl mx-auto animate-fade-in">
      <div class="mb-8">
        <h1 class="section-title">Profile</h1>
        <p class="section-subtitle">Manage your account information</p>
      </div>

      <!-- Avatar -->
      <div class="card mb-6">
        <div class="flex items-center gap-4">
          <div class="w-16 h-16 rounded-2xl bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center text-slate-950 font-display font-800 text-2xl shadow-glow-gold">
            {{ authStore.userInitials }}
          </div>
          <div>
            <h3 class="font-display font-700 text-slate-100">{{ authStore.user?.name }}</h3>
            <p class="text-slate-500 text-sm">{{ authStore.user?.email }}</p>
            <div class="flex items-center gap-2 mt-2">
              <span v-if="authStore.isAdmin" class="badge bg-gold-500/20 text-gold-400 border-gold-500/30 text-xs">Admin</span>
              <span class="badge badge-neutral text-xs">Pro Plan</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Profile info -->
      <div class="card mb-6">
        <div class="flex items-center gap-2 mb-5">
          <User class="w-4.5 h-4.5 text-gold-400" />
          <h2 class="font-display font-700 text-slate-100">Personal Information</h2>
        </div>

        <form @submit.prevent="saveProfile" class="space-y-4">
          <div>
            <label class="label">Full Name</label>
            <input v-model="nameForm.name" type="text" class="input-field" />
          </div>
          <div>
            <label class="label">Email Address</label>
            <input :value="authStore.user?.email" type="email" disabled class="input-field opacity-60 cursor-not-allowed" />
            <p class="text-xs text-slate-600 mt-1">Contact support to change your email address.</p>
          </div>
          <button type="submit" :disabled="authStore.loading" class="btn-primary gap-2">
            <Save class="w-4 h-4" />
            {{ authStore.loading ? 'Saving...' : 'Save Changes' }}
          </button>
        </form>
      </div>

      <!-- Password change -->
      <div class="card">
        <div class="flex items-center gap-2 mb-5">
          <Lock class="w-4.5 h-4.5 text-gold-400" />
          <h2 class="font-display font-700 text-slate-100">Change Password</h2>
        </div>

        <form @submit.prevent="changePassword" class="space-y-4">
          <div>
            <label class="label">Current Password</label>
            <input v-model="passwordForm.old" type="password" placeholder="••••••••" required class="input-field" />
          </div>
          <div>
            <label class="label">New Password</label>
            <input v-model="passwordForm.new" type="password" placeholder="Min. 8 characters" required class="input-field" />
          </div>
          <div>
            <label class="label">Confirm New Password</label>
            <input v-model="passwordForm.confirm" type="password" placeholder="Repeat new password" required class="input-field" />
          </div>
          <div v-if="passwordError" class="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
            {{ passwordError }}
          </div>
          <button type="submit" :disabled="authStore.loading" class="btn-secondary gap-2">
            <Lock class="w-4 h-4" />
            {{ authStore.loading ? 'Updating...' : 'Update Password' }}
          </button>
        </form>
      </div>
    </div>
  </AppLayout>
</template>
