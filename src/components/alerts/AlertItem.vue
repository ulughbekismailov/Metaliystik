<template>
  <div class="card p-4 flex items-start gap-4">
    <div class="w-10 h-10 rounded-xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center flex-shrink-0 text-lg">
      {{ getAlertIcon(alert.type) }}
    </div>
    <div class="flex-1 min-w-0">
      <div class="flex items-start justify-between gap-2 mb-1">
        <p class="text-sm font-semibold text-surface-900 dark:text-surface-100">{{ alert.metalName }} <span class="font-mono text-surface-400">{{ alert.metalSymbol }}</span></p>
        <span :class="['badge', alert.isActive ? 'badge-green' : 'badge-gray']">{{ alert.isActive ? 'Active' : 'Paused' }}</span>
      </div>
      <p class="text-xs text-surface-500 mb-2">{{ alert.description }}</p>
      <div class="flex items-center gap-3 text-xs text-surface-400">
        <span>{{ getChannelIcon(alert.channel) }} {{ alert.channel }}</span>
        <span>·</span>
        <span>Created {{ formatRelative(alert.createdAt) }}</span>
        <span v-if="alert.triggeredAt" class="text-gold-500">· Triggered {{ formatRelative(alert.triggeredAt) }}</span>
      </div>
    </div>
    <div class="flex items-center gap-1 flex-shrink-0">
      <button @click="$emit('toggle', alert.id)" :class="['btn-sm', alert.isActive ? 'btn-secondary' : 'btn-primary']">
        {{ alert.isActive ? 'Pause' : 'Activate' }}
      </button>
      <button @click="$emit('delete', alert.id)" class="btn-ghost btn-sm text-red-400 hover:text-red-500">
        <TrashIcon class="w-4 h-4" />
      </button>
    </div>
  </div>
</template>

<script setup>
import { TrashIcon } from '@heroicons/vue/24/outline'
import { formatRelative } from '@/utils/formatters'

defineProps({ alert: { type: Object, required: true } })
defineEmits(['toggle', 'delete'])

const getAlertIcon = (type) => {
  const map = { price_above: '📈', price_below: '📉', percent_change: '📊', daily_summary: '📋' }
  return map[type] || '🔔'
}
const getChannelIcon = (ch) => ({ in_app: '🔔', email: '📧', telegram: '✈️' }[ch] || '📨')
</script>
