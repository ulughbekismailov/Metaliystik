import { onMounted, onUnmounted } from 'vue'
import { useMetalsStore } from '@/stores/metals'

export function useMetalData(autoRefresh = false, intervalMs = 60000) {
  const metalsStore = useMetalsStore()
  let intervalId = null

  onMounted(async () => {
    if (!metalsStore.metals.length) await metalsStore.fetchMetals()
    if (autoRefresh) {
      intervalId = setInterval(() => metalsStore.refreshPrices(), intervalMs)
    }
  })

  onUnmounted(() => {
    if (intervalId) clearInterval(intervalId)
  })

  return { metalsStore }
}
