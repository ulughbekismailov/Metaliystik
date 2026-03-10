import { computed } from 'vue'
import { useAlertsStore } from '@/stores/alerts'

export function useAlerts(metalId = null) {
  const alertsStore = useAlertsStore()

  const alerts = computed(() =>
    metalId ? alertsStore.alertsByMetal(metalId) : alertsStore.alerts
  )

  return { alerts, alertsStore }
}
