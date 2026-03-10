import { defineStore } from 'pinia'
import { ref, watch } from 'vue'

export const useSettingsStore = defineStore('settings', () => {
  const theme = ref(localStorage.getItem('theme') || 'system')
  const notificationDefaults = ref({ email: true, in_app: true, telegram: false })
  const language = ref('en')
  const quietHoursEnabled = ref(false)
  const quietHoursStart = ref('22:00')
  const quietHoursEnd = ref('08:00')

  const initTheme = () => {
    applyTheme(theme.value)
  }

  const applyTheme = (t) => {
    const root = document.documentElement
    if (t === 'dark') root.classList.add('dark')
    else if (t === 'light') root.classList.remove('dark')
    else {
      const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches
      isDark ? root.classList.add('dark') : root.classList.remove('dark')
    }
  }

  const setTheme = (t) => {
    theme.value = t
    localStorage.setItem('theme', t)
    applyTheme(t)
  }

  watch(theme, applyTheme)

  return { theme, notificationDefaults, language, quietHoursEnabled, quietHoursStart, quietHoursEnd, initTheme, setTheme }
})
