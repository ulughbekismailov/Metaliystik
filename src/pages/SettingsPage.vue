<template>
  <AppLayout title="Settings">
    <div class="max-w-2xl space-y-6 animate-fade-in">
      <h2 class="section-title">Settings</h2>

      <!-- Theme -->
      <div class="card p-6">
        <h3 class="font-display font-semibold text-surface-900 dark:text-surface-100 mb-4">Appearance</h3>
        <div class="grid grid-cols-3 gap-3">
          <button v-for="t in themes" :key="t.value" @click="settingsStore.setTheme(t.value)"
            :class="['flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all', settingsStore.theme === t.value ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20' : 'border-surface-200 dark:border-surface-700 hover:border-surface-300']">
            <span class="text-2xl">{{ t.icon }}</span>
            <span class="text-sm font-medium text-surface-700 dark:text-surface-300">{{ t.label }}</span>
          </button>
        </div>
      </div>

      <!-- Notifications -->
      <div class="card p-6">
        <h3 class="font-display font-semibold text-surface-900 dark:text-surface-100 mb-4">Notifications</h3>
        <div class="space-y-3">
          <div v-for="pref in notifPrefs" :key="pref.key" class="flex items-center justify-between p-3 rounded-xl hover:bg-surface-50 dark:hover:bg-surface-800">
            <div class="flex items-center gap-3">
              <span class="text-xl">{{ pref.icon }}</span>
              <div>
                <p class="text-sm font-medium text-surface-900 dark:text-surface-100">{{ pref.label }}</p>
                <p class="text-xs text-surface-400">{{ pref.description }}</p>
              </div>
            </div>
            <button @click="pref.enabled = !pref.enabled"
              :class="['relative w-12 h-6 rounded-full transition-colors', pref.enabled ? 'bg-primary-600' : 'bg-surface-200 dark:bg-surface-700']">
              <div :class="['absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform', pref.enabled ? 'translate-x-7' : 'translate-x-1']"></div>
            </button>
          </div>
        </div>
      </div>

      <!-- Quiet hours -->
      <div class="card p-6">
        <div class="flex items-center justify-between mb-4">
          <h3 class="font-display font-semibold text-surface-900 dark:text-surface-100">Quiet Hours</h3>
          <button @click="settingsStore.quietHoursEnabled = !settingsStore.quietHoursEnabled"
            :class="['relative w-12 h-6 rounded-full transition-colors', settingsStore.quietHoursEnabled ? 'bg-primary-600' : 'bg-surface-200 dark:bg-surface-700']">
            <div :class="['absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform', settingsStore.quietHoursEnabled ? 'translate-x-7' : 'translate-x-1']"></div>
          </button>
        </div>
        <div v-if="settingsStore.quietHoursEnabled" class="grid grid-cols-2 gap-4">
          <div>
            <label class="label">From</label>
            <input v-model="settingsStore.quietHoursStart" type="time" class="input" />
          </div>
          <div>
            <label class="label">To</label>
            <input v-model="settingsStore.quietHoursEnd" type="time" class="input" />
          </div>
        </div>
      </div>

      <button class="btn-primary">Save Settings</button>
    </div>
  </AppLayout>
</template>

<script setup>
import { reactive } from 'vue'
import { useSettingsStore } from '@/stores/settings'
import AppLayout from '@/components/layout/AppLayout.vue'

const settingsStore = useSettingsStore()

const themes = [
  { value: 'light', label: 'Light', icon: '☀️' },
  { value: 'dark', label: 'Dark', icon: '🌙' },
  { value: 'system', label: 'System', icon: '💻' },
]

const notifPrefs = reactive([
  { key: 'email', label: 'Email Notifications', description: 'Receive alerts via email', icon: '📧', enabled: true },
  { key: 'in_app', label: 'In-App Notifications', description: 'Show alerts inside the app', icon: '🔔', enabled: true },
  { key: 'telegram', label: 'Telegram Bot', description: 'Get alerts on Telegram', icon: '✈️', enabled: false },
  { key: 'weekly', label: 'Weekly Digest', description: 'Summary of market movements', icon: '📊', enabled: true },
])
</script>
