import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import api from '@/utils/api'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(JSON.parse(localStorage.getItem('user') || 'null'))
  const accessToken = ref(localStorage.getItem('access_token') || null)
  const refreshToken = ref(localStorage.getItem('refresh_token') || null)
  const loading = ref(false)
  const error = ref(null)

  const isAuthenticated = computed(() => !!accessToken.value && !!user.value)
  const isAdmin = computed(() => user.value?.is_staff || false)
  const userInitials = computed(() => {
    if (!user.value) return '?'
    const n = user.value.name || user.value.email || ''
    return n.split(' ').map(p => p[0]).join('').toUpperCase().slice(0, 2)
  })

  const setTokens = (access, refresh) => {
    accessToken.value = access
    refreshToken.value = refresh
    localStorage.setItem('access_token', access)
    if (refresh) localStorage.setItem('refresh_token', refresh)
  }

  const setUser = (userData) => {
    user.value = userData
    localStorage.setItem('user', JSON.stringify(userData))
  }

  // MOCK: replace with real API calls
  const login = async (email, password) => {
    loading.value = true
    error.value = null
    try {
      // MOCK LOGIN - replace with: const { data } = await api.post('/api/auth/login/', { email, password })
      await new Promise(r => setTimeout(r, 800))
      const mockUser = {
        id: 1, email, name: email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
        is_staff: email.includes('admin'), notifications: { email: true, telegram: false, in_app: true },
        avatar: null, joinedAt: new Date().toISOString()
      }
      setTokens('mock-access-token-' + Date.now(), 'mock-refresh-token')
      setUser(mockUser)
      return { success: true }
    } catch (err) {
      error.value = err.response?.data?.detail || 'Login failed'
      throw err
    } finally {
      loading.value = false
    }
  }

  const register = async (name, email, password) => {
    loading.value = true
    error.value = null
    try {
      await new Promise(r => setTimeout(r, 1000))
      const mockUser = { id: Date.now(), email, name, is_staff: false, notifications: { email: true, telegram: false, in_app: true }, avatar: null, joinedAt: new Date().toISOString() }
      setTokens('mock-access-token-' + Date.now(), 'mock-refresh-token')
      setUser(mockUser)
      return { success: true }
    } catch (err) {
      error.value = err.response?.data?.detail || 'Registration failed'
      throw err
    } finally {
      loading.value = false
    }
  }

  const logout = () => {
    user.value = null
    accessToken.value = null
    refreshToken.value = null
    localStorage.removeItem('access_token')
    localStorage.removeItem('refresh_token')
    localStorage.removeItem('user')
  }

  const updateProfile = async (data) => {
    loading.value = true
    try {
      await new Promise(r => setTimeout(r, 600))
      setUser({ ...user.value, ...data })
      return { success: true }
    } finally {
      loading.value = false
    }
  }

  const fetchProfile = async () => {
    if (!accessToken.value) return
    try {
      // const { data } = await api.get('/api/auth/profile/')
      // setUser(data)
    } catch (err) {
      console.error('Profile fetch failed', err)
    }
  }

  return { user, accessToken, loading, error, isAuthenticated, isAdmin, userInitials, login, register, logout, updateProfile, fetchProfile }
})
