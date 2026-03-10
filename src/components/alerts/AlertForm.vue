<script setup>
import { ref, computed } from 'vue'
import { useAlertsStore } from '@/stores/alerts'
import { Bell, X } from 'lucide-vue-next'

const props = defineProps({
  metal: { type: Object, required: true },
})

const emit = defineEmits(['close'])
const alertsStore = useAlertsStore()

const form = ref({
  type: 'price_target',
  condition: 'above',
  targetValue: '',
  channel: 'in_app',
  recurringTime: '',
})

const alertTypes = [
  { value: 'price_target', label: 'Price Target' },
  { value: 'percent_change', label: 'Percent Change' },
  { value: 'daily_summary', label: 'Daily Summary' },
]

const channels = [
  { value: 'in_app', label: 'In-App' },
  { value: 'email', label: 'Email' },
  { value: 'telegram', label: 'Telegram' },
]

const placeholder = computed(() => {
  if (form.value.type === 'price_target') return `e.g. ${props.metal.currentPrice.toFixed(0)}`
  if (form.value.type === 'percent_change') return 'e.g. 5'
  return ''
})

const unit = computed(() => {
  if (form.value.type === 'price_target') return 'USD'
  if (form.value.type === 'percent_change') return '%'
  return ''
})

async function submit() {
  await alertsStore.createAlert({
    metalId: props.metal.id,
    metalName: props.metal.name,
    ...form.value,
    targetValue: parseFloat(form.value.targetValue),
  })
  emit('close')
}
</script>

<template>
  <div class="card">
    <div class="flex items-center justify-between mb-5">
      <div class="flex items-center gap-2">
        <Bell class="w-4.5 h-4.5 text-gold-400" />
        <h3 class="font-display font-700 text-slate-100">Set Alert</h3>
      </div>
      <button class="p-1.5 rounded-lg hover:bg-slate-800 transition-colors text-slate-500" @click="emit('close')">
        <X class="w-4 h-4" />
      </button>
    </div>

    <form @submit.prevent="submit" class="space-y-4">
      <!-- Alert type -->
      <div>
        <label class="label">Alert Type</label>
        <div class="grid grid-cols-3 gap-2">
          <button
            v-for="type in alertTypes"
            :key="type.value"
            type="button"
            :class="[
              'px-3 py-2 rounded-lg text-xs font-display font-600 border transition-all',
              form.type === type.value
                ? 'bg-gold-500/20 text-gold-400 border-gold-500/40'
                : 'bg-slate-800 text-slate-400 border-slate-700 hover:border-slate-600',
            ]"
            @click="form.type = type.value"
          >
            {{ type.label }}
          </button>
        </div>
      </div>

      <!-- Condition -->
      <div v-if="form.type !== 'daily_summary'">
        <label class="label">Condition</label>
        <div class="flex gap-2">
          <button
            v-for="c in ['above', 'below']"
            :key="c"
            type="button"
            :class="[
              'flex-1 py-2 rounded-lg text-xs font-display font-600 border capitalize transition-all',
              form.condition === c
                ? 'bg-gold-500/20 text-gold-400 border-gold-500/40'
                : 'bg-slate-800 text-slate-400 border-slate-700 hover:border-slate-600',
            ]"
            @click="form.condition = c"
          >
            {{ c }}
          </button>
        </div>
      </div>

      <!-- Target value -->
      <div v-if="form.type !== 'daily_summary'">
        <label class="label">
          {{ form.type === 'price_target' ? 'Target Price' : 'Change %' }}
        </label>
        <div class="relative">
          <input
            v-model="form.targetValue"
            type="number"
            :placeholder="placeholder"
            step="0.01"
            required
            class="input-field pr-14"
          />
          <span class="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-slate-500 font-mono">{{ unit }}</span>
        </div>
      </div>

      <!-- Daily time -->
      <div v-if="form.type === 'daily_summary'">
        <label class="label">Send daily at</label>
        <input v-model="form.recurringTime" type="time" required class="input-field" />
      </div>

      <!-- Channel -->
      <div>
        <label class="label">Notification Channel</label>
        <div class="grid grid-cols-3 gap-2">
          <button
            v-for="ch in channels"
            :key="ch.value"
            type="button"
            :class="[
              'px-3 py-2 rounded-lg text-xs font-display font-600 border transition-all',
              form.channel === ch.value
                ? 'bg-gold-500/20 text-gold-400 border-gold-500/40'
                : 'bg-slate-800 text-slate-400 border-slate-700 hover:border-slate-600',
            ]"
            @click="form.channel = ch.value"
          >
            {{ ch.label }}
          </button>
        </div>
      </div>

      <button type="submit" :disabled="alertsStore.loading" class="btn-primary w-full justify-center">
        <Bell class="w-4 h-4" />
        {{ alertsStore.loading ? 'Creating...' : 'Create Alert' }}
      </button>
    </form>
  </div>
</template>
