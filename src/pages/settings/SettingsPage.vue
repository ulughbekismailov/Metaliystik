<script setup>
import AppLayout from '@/layouts/AppLayout.vue'
import { useSettingsStore } from '@/stores/settings'
import { Sun, Moon, Monitor, Bell, Globe } from 'lucide-vue-next'

const settingsStore = useSettingsStore()

const themes = [
  { value: 'dark', label: 'Dark', icon: Moon },
  { value: 'light', label: 'Light', icon: Sun },
  { value: 'system', label: 'System', icon: Monitor },
]
</script>

<template>
  <AppLayout>
    <div class="max-w-2xl mx-auto animate-fade-in">
      <div class="mb-8">
        <h1 class="section-title">Settings</h1>
        <p class="section-subtitle">Customize your Metalytics experience</p>
      </div>

      <!-- Appearance -->
      <div class="card mb-6">
        <div class="flex items-center gap-2 mb-5">
          <Sun class="w-4.5 h-4.5 text-gold-400" />
          <h2 class="font-display font-700 text-slate-100">Appearance</h2>
        </div>
        <label class="label">Theme</label>
        <div class="grid grid-cols-3 gap-3">
          <button
            v-for="theme in themes"
            :key="theme.value"
            :class="[
              'flex flex-col items-center gap-2 p-4 rounded-xl border transition-all',
              settingsStore.theme === theme.value
                ? 'bg-gold-500/10 border-gold-500/40 text-gold-400'
                : 'bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-600',
            ]"
            @click="settingsStore.setTheme(theme.value)"
          >
            <component :is="theme.icon" class="w-5 h-5" />
            <span class="text-sm font-display font-600">{{ theme.label }}</span>
          </button>
        </div>
      </div>

      <!-- Notifications -->
      <div class="card mb-6">
        <div class="flex items-center gap-2 mb-5">
          <Bell class="w-4.5 h-4.5 text-gold-400" />
          <h2 class="font-display font-700 text-slate-100">Notifications</h2>
        </div>

        <div class="space-y-4">
          <div
            v-for="channel in [
              { key: 'inApp', label: 'In-App Notifications', desc: 'Receive alerts within the app' },
              { key: 'email', label: 'Email Notifications', desc: 'Get alerts sent to your email' },
              { key: 'telegram', label: 'Telegram Notifications', desc: 'Connect your Telegram bot' },
            ]"
            :key="channel.key"
            class="flex items-center justify-between p-4 rounded-xl bg-slate-800/50 border border-slate-700/50"
          >
            <div>
              <p class="font-display font-600 text-slate-200 text-sm">{{ channel.label }}</p>
              <p class="text-xs text-slate-500 font-body mt-0.5">{{ channel.desc }}</p>
            </div>
            <div class="relative">
              <input type="checkbox" :id="channel.key" class="sr-only peer" defaultChecked />
              <div class="w-11 h-6 bg-slate-700 peer-checked:bg-gold-500 rounded-full cursor-pointer transition-colors" />
              <div class="absolute top-1 left-1 w-4 h-4 bg-white rounded-full peer-checked:translate-x-5 transition-transform shadow-sm" />
            </div>
          </div>
        </div>
      </div>

      <!-- Language -->
      <div class="card">
        <div class="flex items-center gap-2 mb-5">
          <Globe class="w-4.5 h-4.5 text-gold-400" />
          <h2 class="font-display font-700 text-slate-100">Language & Region</h2>
        </div>
        <div>
          <label class="label">Language</label>
          <select class="input-field">
            <option value="en">English (US)</option>
            <option value="de">Deutsch</option>
            <option value="fr">Français</option>
            <option value="es">Español</option>
          </select>
        </div>
      </div>
    </div>
  </AppLayout>
</template>
