<script setup>
import { computed } from 'vue'
import { ExternalLink, Clock } from 'lucide-vue-next'
import dayjs from 'dayjs'
import relativeTime from 'dayjs/plugin/relativeTime'

dayjs.extend(relativeTime)

const props = defineProps({
  item: { type: Object, required: true },
  compact: { type: Boolean, default: false },
})

const sentimentConfig = {
  positive: { class: 'badge-up', label: 'Bullish' },
  negative: { class: 'badge-down', label: 'Bearish' },
  neutral: { class: 'badge-neutral', label: 'Neutral' },
}

const sentiment = computed(() => sentimentConfig[props.item.sentiment] || sentimentConfig.neutral)
const timeAgo = computed(() => dayjs(props.item.publishedAt).fromNow())
</script>

<template>
  <a
    :href="item.url"
    target="_blank"
    rel="noopener noreferrer"
    :class="[
      'group block rounded-xl border border-slate-800 hover:border-slate-700 transition-all duration-200',
      compact ? 'p-3' : 'p-4',
    ]"
  >
    <div class="flex items-start justify-between gap-3">
      <div class="flex-1 min-w-0">
        <div class="flex items-center gap-2 mb-2">
          <span :class="['badge text-xs', sentiment.class]">{{ sentiment.label }}</span>
          <span class="text-xs text-slate-500">{{ item.source }}</span>
        </div>
        <h4 :class="['font-display font-600 text-slate-200 group-hover:text-gold-400 transition-colors leading-snug', compact ? 'text-sm' : 'text-base']">
          {{ item.title }}
        </h4>
        <p v-if="!compact" class="text-sm text-slate-400 mt-2 line-clamp-2 font-body">{{ item.summary }}</p>
        <div class="flex items-center gap-1 mt-2">
          <Clock class="w-3 h-3 text-slate-600" />
          <span class="text-xs text-slate-500">{{ timeAgo }}</span>
          <span v-if="!compact" class="text-xs text-slate-600 ml-1">· {{ item.readTime }}m read</span>
        </div>
      </div>
      <ExternalLink class="w-4 h-4 text-slate-600 group-hover:text-gold-400 transition-colors flex-shrink-0 mt-1" />
    </div>
  </a>
</template>
