<template>
  <AppLayout title="Profile">
    <div class="max-w-2xl space-y-6 animate-fade-in">
      <h2 class="section-title">My Profile</h2>

      <!-- Avatar + name -->
      <div class="card p-6">
        <div class="flex items-center gap-5 mb-6">
          <div class="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-white font-display text-2xl font-bold flex-shrink-0">
            {{ authStore.userInitials }}
          </div>
          <div>
            <h3 class="font-display font-bold text-xl text-surface-900 dark:text-surface-100">{{ authStore.user?.name }}</h3>
            <p class="text-surface-500">{{ authStore.user?.email }}</p>
            <div class="flex items-center gap-2 mt-2">
              <span v-if="authStore.isAdmin" class="badge badge-gold">Admin</span>
              <span class="badge badge-green">Active</span>
            </div>
          </div>
        </div>
        <form @submit.prevent="handleUpdate" class="space-y-4">
          <div class="grid sm:grid-cols-2 gap-4">
            <div>
              <label class="label">Full name</label>
              <input v-model="form.name" type="text" class="input" />
            </div>
            <div>
              <label class="label">Email</label>
              <input v-model="form.email" type="email" class="input" />
            </div>
          </div>
          <button type="submit" class="btn-primary" :disabled="authStore.loading">
            {{ authStore.loading ? 'Saving...' : 'Save Changes' }}
          </button>
        </form>
      </div>

      <!-- Password -->
      <div class="card p-6">
        <h3 class="font-display font-semibold text-surface-900 dark:text-surface-100 mb-4">Change Password</h3>
        <form @submit.prevent="handlePasswordChange" class="space-y-4">
          <div>
            <label class="label">Current Password</label>
            <input v-model="pwForm.current" type="password" class="input" placeholder="••••••••" />
          </div>
          <div class="grid sm:grid-cols-2 gap-4">
            <div>
              <label class="label">New Password</label>
              <input v-model="pwForm.new" type="password" class="input" placeholder="••••••••" />
            </div>
            <div>
              <label class="label">Confirm New</label>
              <input v-model="pwForm.confirm" type="password" class="input" placeholder="••••••••" />
            </div>
          </div>
          <button type="submit" class="btn-secondary">Update Password</button>
        </form>
      </div>

      <!-- Danger zone -->
      <div class="card p-6 border-red-200 dark:border-red-900">
        <h3 class="font-display font-semibold text-red-500 mb-2">Danger Zone</h3>
        <p class="text-sm text-surface-500 mb-4">Permanently delete your account and all associated data.</p>
        <button class="btn-danger btn-sm">Delete Account</button>
      </div>
    </div>
  </AppLayout>
</template>

<script setup>
import { reactive } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useToast } from 'vue-toastification'
import AppLayout from '@/components/layout/AppLayout.vue'

const authStore = useAuthStore()
const toast = useToast()

const form = reactive({ name: authStore.user?.name || '', email: authStore.user?.email || '' })
const pwForm = reactive({ current: '', new: '', confirm: '' })

const handleUpdate = async () => {
  await authStore.updateProfile(form)
  toast.success('Profile updated!')
}

const handlePasswordChange = async () => {
  if (pwForm.new !== pwForm.confirm) { toast.error('Passwords do not match'); return }
  toast.success('Password updated! (mock)')
}
</script>
