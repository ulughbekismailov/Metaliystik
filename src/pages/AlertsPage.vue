<template>
  <AppLayout title="Alerts">
    <div class="space-y-6 animate-fade-in">
      <div class="flex items-center justify-between">
        <div>
          <h2 class="section-title">Price Alerts</h2>
          <p class="text-sm text-surface-500 mt-1">{{ activeAlerts.length }} active alerts monitoring the markets</p>
        </div>
        <router-link to="/dashboard" class="btn-primary">
          + New Alert
        </router-link>
      </div>

      <!-- Tabs -->
      <div class="flex gap-1 bg-surface-100 dark:bg-surface-800 rounded-xl p-1 w-fit">
        <button v-for="tab in tabs" :key="tab.value" @click="activeTab = tab.value"
          :class="['px-4 py-2 text-sm font-medium rounded-lg transition-all', activeTab === tab.value ? 'bg-white dark:bg-surface-700 text-surface-900 dark:text-surface-100 shadow-sm' : 'text-surface-500 hover:text-surface-700']">
          {{ tab.label }}
          <span v-if="tab.count !== undefined" class="ml-1.5 px-1.5 py-0.5 rounded-full text-xs bg-surface-200 dark:bg-surface-600">{{ tab.count }}</span>
        </button>
      </div>

      <!-- Loading -->
      <div v-if="alertsStore.loading" class="space-y-3">
        <div v-for="i in 3" :key="i" class="skeleton h-24 rounded-2xl"></div>
      </div>

      <!-- Active Alerts -->
      <div v-else-if="activeTab === 'active'">
        <EmptyState v-if="!activeAlerts.length" icon="🔕" title="No active alerts" description="Create alerts on any metal's detail page to get notified when prices move.">
          <router-link to="/dashboard" class="btn-primary">Browse Metals</router-link>
        </EmptyState>
        <div v-else class="space-y-3">
          <AlertItem v-for="alert in activeAlerts" :key="alert.id" :alert="alert"
            @toggle="alertsStore.toggleAlert($event)"
            @delete="confirmDelete(alert)" />
        </div>
      </div>

      <!-- All Alerts -->
      <div v-else-if="activeTab === 'all'">
        <div v-if="!alertsStore.alerts.length" class="text-center py-12 text-surface-400">No alerts yet.</div>
        <div v-else class="space-y-3">
          <AlertItem v-for="alert in alertsStore.alerts" :key="alert.id" :alert="alert"
            @toggle="alertsStore.toggleAlert($event)"
            @delete="confirmDelete(alert)" />
        </div>
      </div>

      <!-- History -->
      <div v-else-if="activeTab === 'history'">
        <EmptyState v-if="!alertsStore.alertHistory.length" icon="📋" title="No triggered alerts yet" description="When your price alerts are triggered, you'll see them here.">
        </EmptyState>
        <div v-else class="space-y-3">
          <AlertItem v-for="alert in alertsStore.alertHistory" :key="alert.id" :alert="alert"
            @toggle="alertsStore.toggleAlert($event)"
            @delete="confirmDelete(alert)" />
        </div>
      </div>

      <!-- Global settings card -->
      <div class="card p-6">
        <h3 class="font-display font-semibold text-surface-900 dark:text-surface-100 mb-4">Notification Preferences</h3>
        <div class="grid sm:grid-cols-3 gap-4">
          <div v-for="ch in channels" :key="ch.value"
            :class="['flex items-center gap-3 p-4 rounded-xl border-2 transition-all cursor-pointer', ch.enabled ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20' : 'border-surface-200 dark:border-surface-700']"
            @click="ch.enabled = !ch.enabled">
            <span class="text-2xl">{{ ch.icon }}</span>
            <div class="flex-1">
              <p class="font-medium text-sm text-surface-900 dark:text-surface-100">{{ ch.label }}</p>
              <p class="text-xs text-surface-400">{{ ch.enabled ? 'Enabled' : 'Disabled' }}</p>
            </div>
            <div :class="['w-5 h-5 rounded-full border-2 flex items-center justify-center', ch.enabled ? 'border-primary-500 bg-primary-500' : 'border-surface-300']">
              <div v-if="ch.enabled" class="w-2.5 h-2.5 bg-white rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <ConfirmModal :show="deleteModal.show" title="Delete alert?" :message="`Remove alert for ${deleteModal.alert?.metalName}? This cannot be undone.`" icon="🗑️" confirm-label="Delete" danger
      @confirm="handleDelete" @cancel="deleteModal.show = false" />
  </AppLayout>
</template>

<script setup>
import { reactive, ref, computed, onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useAlertsStore } from '@/stores/alerts'
import AppLayout from '@/components/layout/AppLayout.vue'
import AlertItem from '@/components/alerts/AlertItem.vue'
import EmptyState from '@/components/common/EmptyState.vue'
import ConfirmModal from '@/components/common/ConfirmModal.vue'

const alertsStore = useAlertsStore()
const { activeAlerts } = storeToRefs(alertsStore)
const activeTab = ref('active')

const tabs = computed(() => [
  { value: 'active', label: 'Active', count: activeAlerts.value.length },
  { value: 'all', label: 'All Alerts', count: alertsStore.alerts.length },
  { value: 'history', label: 'History', count: alertsStore.alertHistory.length },
])

const channels = reactive([
  { value: 'in_app', label: 'In-App', icon: '🔔', enabled: true },
  { value: 'email', label: 'Email', icon: '📧', enabled: true },
  { value: 'telegram', label: 'Telegram', icon: '✈️', enabled: false },
])

const deleteModal = reactive({ show: false, alert: null })
const confirmDelete = (alert) => { deleteModal.alert = alert; deleteModal.show = true }
const handleDelete = async () => {
  await alertsStore.deleteAlert(deleteModal.alert.id)
  deleteModal.show = false
}

onMounted(() => alertsStore.fetchAlerts())
</script>
