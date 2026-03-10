<template>
  <div class="card p-5">
    <div class="flex items-center justify-between mb-4">
      <h3 class="font-display font-semibold text-surface-900 dark:text-surface-100">Market News</h3>
      <span class="text-xs text-surface-400">{{ news.length }} articles</span>
    </div>
    <div v-if="newsStore.loading" class="space-y-3">
      <div v-for="i in 3" :key="i" class="skeleton h-14"></div>
    </div>
    <div v-else class="space-y-3">
      <a v-for="item in news" :key="item.id" :href="item.url" target="_blank"
        class="flex items-start gap-3 p-3 rounded-xl hover:bg-surface-50 dark:hover:bg-surface-800 transition-colors group">
        <span :class="['badge flex-shrink-0 mt-0.5', sentimentColor(item.sentiment)]">
          {{ item.sentiment === 'positive' ? '+' : item.sentiment === 'negative' ? '-' : '~' }}
        </span>
        <div class="flex-1 min-w-0">
          <p class="text-sm font-medium text-surface-900 dark:text-surface-100 group-hover:text-primary-600 dark:group-hover:text-primary-400 line-clamp-2 leading-snug">{{ item.title }}</p>
          <div class="flex items-center gap-2 mt-1">
            <span class="text-xs text-surface-400">{{ item.source }}</span>
            <span class="text-surface-300 dark:text-surface-600">·</span>
            <span class="text-xs text-surface-400">{{ formatRelative(item.publishedAt) }}</span>
            <span class="text-xs badge badge-gray ml-auto">{{ item.metal }}</span>
          </div>
        </div>
      </a>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useNewsStore } from '@/stores/news'
import { sentimentColor, formatRelative } from '@/utils/formatters'

const props = defineProps({ metalId: { type: Number, default: null } })
const newsStore = useNewsStore()
const news = computed(() => props.metalId ? newsStore.newsByMetal(props.metalId) : newsStore.latestNews)
onMounted(() => newsStore.fetchNews(props.metalId))
</script>
