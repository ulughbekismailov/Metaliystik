import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { mockNews } from '@/utils/mockData'

export const useNewsStore = defineStore('news', () => {
  const news = ref([])
  const loading = ref(false)

  const newsByMetal = computed(() => (metalId) => news.value.filter(n => n.metalId === Number(metalId)))
  const latestNews = computed(() => news.value.slice(0, 5))

  const fetchNews = async (metalId = null) => {
    loading.value = true
    try {
      await new Promise(r => setTimeout(r, 300))
      news.value = metalId ? mockNews.filter(n => n.metalId === Number(metalId)) : mockNews
    } finally {
      loading.value = false
    }
  }

  return { news, loading, newsByMetal, latestNews, fetchNews }
})
