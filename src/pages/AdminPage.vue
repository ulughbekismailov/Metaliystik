<template>
  <AppLayout title="Admin Panel">
    <div class="space-y-6 animate-fade-in">
      <div class="flex items-center gap-3">
        <span class="text-2xl">🛡️</span>
        <div>
          <h2 class="section-title">Admin Panel</h2>
          <p class="text-sm text-surface-500">Platform analytics and user management</p>
        </div>
      </div>

      <!-- Stats grid -->
      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <AdminStatCard icon="👥" label="Total Users" :value="stats.totalUsers.toLocaleString()" :trend="12" />
        <AdminStatCard icon="🟢" label="Active Today" :value="stats.activeUsersToday" :trend="8" />
        <AdminStatCard icon="✨" label="New This Week" :value="stats.newUsersLastWeek" :trend="23" />
        <AdminStatCard icon="🔔" label="Alerts Triggered" :value="stats.totalAlertsTriggered.toLocaleString()" :trend="5" />
        <AdminStatCard icon="🎯" label="Forecast Accuracy" :value="stats.predictionAccuracy + '%'" :trend="2" />
        <AdminStatCard icon="⏱️" label="Avg Session" :value="stats.avgSessionMinutes + ' min'" :trend="-3" />
      </div>

      <!-- Recent users -->
      <div class="card p-6">
        <div class="flex items-center justify-between mb-4">
          <h3 class="font-display font-semibold text-surface-900 dark:text-surface-100">Recent Users</h3>
          <button class="btn-secondary btn-sm">View All</button>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-sm">
            <thead>
              <tr class="text-left text-surface-400 border-b border-surface-200 dark:border-surface-700">
                <th class="pb-3 font-medium">User</th>
                <th class="pb-3 font-medium">Joined</th>
                <th class="pb-3 font-medium">Status</th>
                <th class="pb-3 font-medium">Alerts</th>
                <th class="pb-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-surface-100 dark:divide-surface-800">
              <tr v-for="user in stats.recentUsers" :key="user.id" class="hover:bg-surface-50 dark:hover:bg-surface-800/50 transition-colors">
                <td class="py-3">
                  <div class="flex items-center gap-3">
                    <div class="w-8 h-8 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600 dark:text-primary-400 text-xs font-bold">
                      {{ user.name.split(' ').map(n => n[0]).join('').toUpperCase() }}
                    </div>
                    <div>
                      <p class="font-medium text-surface-900 dark:text-surface-100">{{ user.name }}</p>
                      <p class="text-xs text-surface-400">{{ user.email }}</p>
                    </div>
                  </div>
                </td>
                <td class="py-3 text-surface-500">{{ formatRelative(user.joinedAt) }}</td>
                <td class="py-3">
                  <span :class="['badge', user.isActive ? 'badge-green' : 'badge-gray']">{{ user.isActive ? 'Active' : 'Inactive' }}</span>
                </td>
                <td class="py-3 text-surface-600 dark:text-surface-400">{{ user.alerts }}</td>
                <td class="py-3">
                  <button class="btn-ghost btn-sm text-xs">View</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Accuracy chart placeholder -->
      <div class="card p-6">
        <h3 class="font-display font-semibold text-surface-900 dark:text-surface-100 mb-4">Forecast Accuracy by Metal</h3>
        <div class="space-y-3">
          <div v-for="item in accuracyData" :key="item.name" class="flex items-center gap-4">
            <span class="text-sm text-surface-600 dark:text-surface-400 w-20 flex-shrink-0">{{ item.name }}</span>
            <div class="flex-1 bg-surface-100 dark:bg-surface-800 rounded-full h-2">
              <div class="h-2 rounded-full transition-all duration-700" :style="{ width: item.accuracy + '%', backgroundColor: item.color }"></div>
            </div>
            <span class="text-sm font-mono font-semibold text-surface-700 dark:text-surface-300 w-12 text-right">{{ item.accuracy }}%</span>
          </div>
        </div>
      </div>
    </div>
  </AppLayout>
</template>

<script setup>
import { mockAdminStats } from '@/utils/mockData'
import { formatRelative } from '@/utils/formatters'
import AppLayout from '@/components/layout/AppLayout.vue'
import AdminStatCard from '@/components/admin/AdminStatCard.vue'

const stats = mockAdminStats

const accuracyData = [
  { name: 'Gold', accuracy: 84, color: '#f59e0b' },
  { name: 'Silver', accuracy: 76, color: '#94a3b8' },
  { name: 'Copper', accuracy: 71, color: '#b45309' },
  { name: 'Platinum', accuracy: 69, color: '#cbd5e1' },
  { name: 'Palladium', accuracy: 78, color: '#a78bfa' },
  { name: 'Aluminum', accuracy: 73, color: '#38bdf8' },
]
</script>
