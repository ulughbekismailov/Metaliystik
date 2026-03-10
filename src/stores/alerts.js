import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { mockAlerts } from '@/utils/mockData'
import { useToast } from 'vue-toastification'

export const useAlertsStore = defineStore('alerts', () => {
  const alerts = ref([])
  const alertHistory = ref([])
  const loading = ref(false)
  const toast = useToast()

  const activeAlerts = computed(() => alerts.value.filter(a => a.isActive))
  const alertsByMetal = computed(() => (metalId) => alerts.value.filter(a => a.metalId === Number(metalId)))

  const fetchAlerts = async () => {
    loading.value = true
    try {
      await new Promise(r => setTimeout(r, 400))
      alerts.value = [...mockAlerts]
      alertHistory.value = mockAlerts.filter(a => a.triggeredAt)
    } finally {
      loading.value = false
    }
  }

  const createAlert = async (alertData) => {
    loading.value = true
    try {
      await new Promise(r => setTimeout(r, 500))
      const newAlert = {
        id: Date.now(),
        ...alertData,
        isActive: true,
        createdAt: new Date().toISOString(),
        triggeredAt: null,
        description: `Alert on ${alertData.metalName}`
      }
      alerts.value.unshift(newAlert)
      toast.success('Alert created successfully!')
      return newAlert
    } finally {
      loading.value = false
    }
  }

  const updateAlert = async (id, data) => {
    const idx = alerts.value.findIndex(a => a.id === id)
    if (idx !== -1) {
      alerts.value[idx] = { ...alerts.value[idx], ...data }
      toast.success('Alert updated!')
    }
  }

  const deleteAlert = async (id) => {
    alerts.value = alerts.value.filter(a => a.id !== id)
    toast.success('Alert deleted')
  }

  const toggleAlert = async (id) => {
    const alert = alerts.value.find(a => a.id === id)
    if (alert) {
      alert.isActive = !alert.isActive
      toast.info(alert.isActive ? 'Alert activated' : 'Alert paused')
    }
  }

  return { alerts, alertHistory, loading, activeAlerts, alertsByMetal, fetchAlerts, createAlert, updateAlert, deleteAlert, toggleAlert }
})
