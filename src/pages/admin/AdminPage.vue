<script setup>
import AppLayout from '@/layouts/AppLayout.vue'
import { ADMIN_STATS, ADMIN_USERS } from '@/utils/mockData'
import { Users, TrendingUp, Bell, Target, ShieldCheck, CheckCircle } from 'lucide-vue-next'
import dayjs from 'dayjs'

const stats = [
  { label: 'Total Users', value: ADMIN_STATS.totalUsers.toLocaleString(), icon: Users, color: 'text-blue-400', bg: 'bg-blue-500/10' },
  { label: 'Active Today', value: ADMIN_STATS.activeUsersToday.toLocaleString(), icon: CheckCircle, color: 'text-green-400', bg: 'bg-green-500/10' },
  { label: 'New This Week', value: ADMIN_STATS.newUsersLastWeek.toLocaleString(), icon: TrendingUp, color: 'text-gold-400', bg: 'bg-gold-500/10' },
  { label: 'Alerts Sent', value: ADMIN_STATS.totalAlertsSent.toLocaleString(), icon: Bell, color: 'text-purple-400', bg: 'bg-purple-500/10' },
  { label: 'Forecast Accuracy', value: ADMIN_STATS.predictionAccuracy + '%', icon: Target, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
  { label: 'Avg. Session', value: ADMIN_STATS.avgSessionDuration, icon: ShieldCheck, color: 'text-rose-400', bg: 'bg-rose-500/10' },
]

const planColors = {
  Pro: 'bg-gold-500/20 text-gold-400 border-gold-500/30',
  Free: 'bg-slate-700 text-slate-400 border-slate-600',
  Enterprise: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
}
</script>

<template>
  <AppLayout>
    <div class="max-w-6xl mx-auto animate-fade-in">
      <div class="flex items-center gap-3 mb-8">
        <div class="w-9 h-9 rounded-xl bg-gold-500/10 border border-gold-500/20 flex items-center justify-center">
          <ShieldCheck class="w-5 h-5 text-gold-400" />
        </div>
        <div>
          <h1 class="section-title">Admin Panel</h1>
          <p class="section-subtitle">Platform analytics and user management</p>
        </div>
      </div>

      <!-- Stats grid -->
      <div class="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        <div v-for="stat in stats" :key="stat.label" class="card hover:border-slate-700 transition-colors">
          <div class="flex items-center gap-3 mb-3">
            <div :class="['w-9 h-9 rounded-lg flex items-center justify-center', stat.bg]">
              <component :is="stat.icon" :class="['w-4.5 h-4.5', stat.color]" />
            </div>
            <span class="text-xs text-slate-500 uppercase tracking-wider font-display">{{ stat.label }}</span>
          </div>
          <div class="font-display font-800 text-2xl text-slate-100">{{ stat.value }}</div>
        </div>
      </div>

      <!-- Weekly growth banner -->
      <div class="card mb-8 bg-gradient-to-r from-gold-500/10 to-transparent border-gold-500/20">
        <div class="flex items-center gap-4">
          <div class="w-12 h-12 rounded-xl bg-gold-500/20 flex items-center justify-center">
            <TrendingUp class="w-6 h-6 text-gold-400" />
          </div>
          <div>
            <h3 class="font-display font-700 text-slate-100">+{{ ADMIN_STATS.weeklyGrowth }}% Weekly Growth</h3>
            <p class="text-slate-400 text-sm font-body">Platform is growing steadily. Monthly revenue: ${{ ADMIN_STATS.monthlyRevenue.toLocaleString() }}</p>
          </div>
        </div>
      </div>

      <!-- User table -->
      <div class="card">
        <div class="flex items-center gap-2 mb-5">
          <Users class="w-4.5 h-4.5 text-gold-400" />
          <h2 class="font-display font-700 text-slate-100">Recent Users</h2>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-sm">
            <thead>
              <tr class="border-b border-slate-800">
                <th class="text-left py-3 px-2 text-xs text-slate-500 font-display uppercase tracking-wider">User</th>
                <th class="text-left py-3 px-2 text-xs text-slate-500 font-display uppercase tracking-wider">Plan</th>
                <th class="text-left py-3 px-2 text-xs text-slate-500 font-display uppercase tracking-wider">Alerts</th>
                <th class="text-left py-3 px-2 text-xs text-slate-500 font-display uppercase tracking-wider">Joined</th>
                <th class="text-left py-3 px-2 text-xs text-slate-500 font-display uppercase tracking-wider">Role</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="user in ADMIN_USERS"
                :key="user.id"
                class="border-b border-slate-800/50 hover:bg-slate-800/30 transition-colors"
              >
                <td class="py-3 px-2">
                  <div class="flex items-center gap-3">
                    <div class="w-7 h-7 rounded-full bg-gradient-to-br from-slate-600 to-slate-700 flex items-center justify-center text-xs font-display font-700 text-slate-300">
                      {{ user.name.split(' ').map(n => n[0]).join('') }}
                    </div>
                    <div>
                      <p class="font-display font-600 text-slate-200">{{ user.name }}</p>
                      <p class="text-xs text-slate-500">{{ user.email }}</p>
                    </div>
                  </div>
                </td>
                <td class="py-3 px-2">
                  <span :class="['badge text-xs', planColors[user.plan] || 'badge-neutral']">{{ user.plan }}</span>
                </td>
                <td class="py-3 px-2 font-mono text-slate-300">{{ user.alerts }}</td>
                <td class="py-3 px-2 text-slate-500 text-xs">{{ dayjs(user.joinedAt).format('MMM D, YYYY') }}</td>
                <td class="py-3 px-2">
                  <span v-if="user.isStaff" class="badge bg-gold-500/20 text-gold-400 border-gold-500/30 text-xs">Admin</span>
                  <span v-else class="text-slate-600 text-xs">User</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </AppLayout>
</template>
