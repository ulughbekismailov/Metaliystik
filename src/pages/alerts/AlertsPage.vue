<script setup>
import { onMounted } from 'vue'
import AppLayout from '@/layouts/AppLayout.vue'
import EmptyState from '@/components/common/EmptyState.vue'
import { useAlertsStore } from '@/stores/alerts'
import { useRouter } from 'vue-router'
import { Bell, Trash2, Pause, Play, Clock, History } from 'lucide-vue-next'
import dayjs from 'dayjs'
import relativeTime from 'dayjs/plugin/relativeTime'

dayjs.extend(relativeTime)

const alertsStore = useAlertsStore()
const router = useRouter()

const channelLabels = { in_app: 'In-App', email: 'Email', telegram: 'Telegram' }
const typeLabels = { price_target: 'Price Target', percent_change: '% Change', daily_summary: 'Daily Summary' }
</script>

<template>
  <AppLayout>
    <div class="max-w-4xl mx-auto animate-fade-in">
      <!-- Header -->
      <div class="mb-8">
        <h1 class="section-title">Alerts Center</h1>
        <p class="section-subtitle">Manage your price notifications and triggers</p>
      </div>

      <!-- Active alerts -->
      <div class="mb-8">
        <div class="flex items-center gap-2 mb-4">
          <Bell class="w-4.5 h-4.5 text-gold-400" />
          <h2 class="font-display font-700 text-slate-200">Active Alerts</h2>
          <span class="badge bg-gold-500/20 text-gold-400 border-gold-500/30 text-xs">{{ alertsStore.activeAlerts.length }}</span>
        </div>

        <EmptyState
          v-if="alertsStore.alerts.length === 0"
          title="No alerts yet"
          description="Set price alerts on any metal to get notified when conditions are met."
          icon="🔔"
          actionLabel="Browse Metals"
          @action="router.push('/metals')"
        />

        <div v-else class="space-y-3">
          <div
            v-for="alert in alertsStore.alerts"
            :key="alert.id"
            class="card hover:border-slate-700 transition-all"
          >
            <div class="flex items-center justify-between gap-4">
              <div class="flex items-center gap-3 min-w-0">
                <!-- Status dot -->
                <div :class="['w-2.5 h-2.5 rounded-full flex-shrink-0', alert.isActive ? 'bg-green-400 shadow-glow-green animate-pulse-slow' : 'bg-slate-600']" />

                <div class="min-w-0">
                  <div class="flex items-center gap-2 flex-wrap">
                    <span class="font-display font-700 text-slate-100">{{ alert.metalName }}</span>
                    <span class="badge badge-neutral text-xs">{{ typeLabels[alert.type] || alert.type }}</span>
                    <span class="badge bg-blue-500/20 text-blue-400 border-blue-500/30 text-xs">{{ channelLabels[alert.channel] || alert.channel }}</span>
                  </div>
                  <p class="text-sm text-slate-400 mt-1 font-body">
                    <template v-if="alert.type === 'price_target'">
                      Alert when price goes {{ alert.condition }} ${{ alert.targetValue?.toLocaleString() }}
                    </template>
                    <template v-else-if="alert.type === 'percent_change'">
                      Alert on {{ alert.condition }} {{ alert.targetValue }}% change
                    </template>
                    <template v-else>
                      Daily summary at {{ alert.recurringTime || 'set time' }}
                    </template>
                  </p>
                  <div class="flex items-center gap-1 mt-1">
                    <Clock class="w-3 h-3 text-slate-600" />
                    <span class="text-xs text-slate-600">Created {{ dayjs(alert.createdAt).fromNow() }}</span>
                  </div>
                </div>
              </div>

              <!-- Actions -->
              <div class="flex items-center gap-1 flex-shrink-0">
                <button
                  class="p-2 rounded-lg hover:bg-slate-800 transition-colors"
                  :title="alert.isActive ? 'Pause' : 'Activate'"
                  @click="alertsStore.toggleAlert(alert.id)"
                >
                  <Pause v-if="alert.isActive" class="w-4 h-4 text-slate-400" />
                  <Play v-else class="w-4 h-4 text-green-400" />
                </button>
                <button
                  class="p-2 rounded-lg hover:bg-red-500/10 transition-colors"
                  title="Delete"
                  @click="alertsStore.deleteAlert(alert.id)"
                >
                  <Trash2 class="w-4 h-4 text-slate-500 hover:text-red-400 transition-colors" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Trigger history -->
      <div>
        <div class="flex items-center gap-2 mb-4">
          <History class="w-4.5 h-4.5 text-slate-500" />
          <h2 class="font-display font-700 text-slate-200">Trigger History</h2>
        </div>

        <EmptyState
          v-if="alertsStore.alertHistory.length === 0"
          title="No alert history"
          description="Past triggered alerts will appear here."
          icon="📋"
        />

        <div v-else class="space-y-2">
          <div
            v-for="item in alertsStore.alertHistory"
            :key="item.id"
            class="flex items-center gap-3 p-4 rounded-xl bg-slate-900 border border-slate-800"
          >
            <div class="w-8 h-8 rounded-lg bg-green-500/10 border border-green-500/20 flex items-center justify-center flex-shrink-0">
              <Bell class="w-3.5 h-3.5 text-green-400" />
            </div>
            <div class="flex-1 min-w-0">
              <p class="text-sm text-slate-300 font-body">{{ item.message }}</p>
              <div class="flex items-center gap-2 mt-1">
                <span class="badge badge-neutral text-xs">{{ channelLabels[item.channel] || item.channel }}</span>
                <span class="text-xs text-slate-600">{{ dayjs(item.triggeredAt).fromNow() }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </AppLayout>
</template>
