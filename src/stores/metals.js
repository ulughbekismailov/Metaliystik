import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { mockMetals, generateHistoricalData } from '@/utils/mockData'

export const useMetalsStore = defineStore('metals', () => {
  const metals = ref([])
  const selectedMetal = ref(null)
  const historicalData = ref({})
  const loading = ref(false)
  const detailLoading = ref(false)
  const error = ref(null)
  const lastUpdated = ref(null)
  const searchQuery = ref('')
  const filterCategory = ref('all')

  const filteredMetals = computed(() => {
    let list = metals.value
    if (searchQuery.value) {
      const q = searchQuery.value.toLowerCase()
      list = list.filter(m => m.name.toLowerCase().includes(q) || m.symbol.toLowerCase().includes(q))
    }
    if (filterCategory.value !== 'all') {
      list = list.filter(m => m.category === filterCategory.value)
    }
    return list
  })

  const favoriteMetals = computed(() => metals.value.filter(m => m.isFavorite))
  const getById = computed(() => (id) => metals.value.find(m => m.id === Number(id)))

  const fetchMetals = async () => {
    loading.value = true
    error.value = null
    try {
      // const { data } = await api.get('/api/metals')
      await new Promise(r => setTimeout(r, 600))
      metals.value = mockMetals.map(m => ({
        ...m,
        currentPrice: m.currentPrice * (1 + (Math.random() - 0.5) * 0.002)
      }))
      lastUpdated.value = new Date()
    } catch (err) {
      error.value = 'Failed to fetch metal prices'
    } finally {
      loading.value = false
    }
  }

  const fetchMetalDetail = async (id) => {
    detailLoading.value = true
    try {
      await new Promise(r => setTimeout(r, 400))
      const metal = mockMetals.find(m => m.id === Number(id))
      if (metal) {
        selectedMetal.value = metal
        if (!historicalData.value[id]) {
          historicalData.value[id] = {
            '7d': generateHistoricalData(metal.currentPrice, 7),
            '30d': generateHistoricalData(metal.currentPrice, 30),
            '90d': generateHistoricalData(metal.currentPrice, 90),
          }
        }
      }
    } finally {
      detailLoading.value = false
    }
  }

  const toggleFavorite = (id) => {
    const metal = metals.value.find(m => m.id === Number(id))
    if (metal) metal.isFavorite = !metal.isFavorite
  }

  const refreshPrices = async () => {
    metals.value = metals.value.map(m => ({
      ...m,
      previousPrice: m.currentPrice,
      currentPrice: m.currentPrice * (1 + (Math.random() - 0.49) * 0.008),
      change: m.change + (Math.random() - 0.5) * 2,
      changePercent: m.changePercent + (Math.random() - 0.5) * 0.1,
    }))
    lastUpdated.value = new Date()
  }

  return {
    metals, selectedMetal, historicalData, loading, detailLoading, error, lastUpdated,
    searchQuery, filterCategory, filteredMetals, favoriteMetals, getById,
    fetchMetals, fetchMetalDetail, toggleFavorite, refreshPrices
  }
})
