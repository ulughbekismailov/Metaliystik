<template>
  <div class="card p-5">
    <h3 class="font-display font-semibold text-surface-900 dark:text-surface-100 mb-4">Set Price Alert</h3>
    <form @submit.prevent="handleSubmit" class="space-y-4">
      <div>
        <label class="label">Alert Type</label>
        <select v-model="form.type" class="input">
          <option value="price_above">Price rises above</option>
          <option value="price_below">Price falls below</option>
          <option value="percent_change">Changes by (%)</option>
          <option value="daily_summary">Daily summary</option>
        </select>
      </div>
      <div v-if="form.type !== 'daily_summary'">
        <label class="label">{{ form.type === 'percent_change' ? 'Percentage (%)' : 'Target Price ($)' }}</label>
        <input v-model.number="form.targetValue" type="number" step="0.01" min="0" class="input"
          :placeholder="form.type === 'percent_change' ? 'e.g. 5' : 'e.g. 2500'" required />
      </div>
      <div v-if="form.type === 'daily_summary'">
        <label class="label">Summary Time</label>
        <input v-model="form.summaryTime" type="time" class="input" />
      </div>
      <div>
        <label class="label">Notification Channel</label>
        <div class="grid grid-cols-3 gap-2">
          <button v-for="ch in channels" :key="ch.value" type="button"
            @click="form.channel = ch.value"
            :class="['flex flex-col items-center gap-1 p-3 rounded-xl border-2 transition-all text-xs font-medium',
              form.channel === ch.value ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400' : 'border-surface-200 dark:border-surface-700 text-surface-500 hover:border-surface-300']">
            <span class="text-xl">{{ ch.icon }}</span>
            {{ ch.label }}
          </button>
        </div>
      </div>
      <button type="submit" class="btn-primary w-full" :disabled="alertsStore.loading">
        <span v-if="alertsStore.loading">Creating...</span>
        <span v-else>Create Alert</span>
      </button>
    </form>
  </div>
</template>

<script setup>
import { reactive } from 'vue'
import { useAlertsStore } from '@/stores/alerts'

const props = defineProps({ metal: { type: Object, required: true } })
const alertsStore = useAlertsStore()

const form = reactive({ type: 'price_above', targetValue: null, channel: 'in_app', summaryTime: '09:00' })
const channels = [
  { value: 'in_app', label: 'In-App', icon: '🔔' },
  { value: 'email', label: 'Email', icon: '📧' },
  { value: 'telegram', label: 'Telegram', icon: '✈️' }
]

const handleSubmit = async () => {
  await alertsStore.createAlert({
    metalId: props.metal.id,
    metalName: props.metal.name,
    metalSymbol: props.metal.symbol,
    ...form
  })
  form.targetValue = null
}
</script>
