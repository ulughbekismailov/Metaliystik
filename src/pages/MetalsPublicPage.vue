<template>
  <div class="min-h-screen bg-surface-950 text-white">
    <nav class="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 glass border-b border-surface-800">
      <router-link to="/" class="flex items-center gap-2">
        <div class="w-7 h-7 rounded-lg bg-primary-600 flex items-center justify-center"><span class="font-display font-bold text-xs">M</span></div>
        <span class="font-display font-bold">Metalytics</span>
      </router-link>
      <div class="flex items-center gap-3">
        <router-link to="/login" class="btn-ghost btn-sm text-surface-300">Login</router-link>
        <router-link to="/register" class="btn-primary btn-sm">Sign up</router-link>
      </div>
    </nav>
    <div class="pt-24 pb-16 px-6 max-w-6xl mx-auto">
      <div class="mb-10">
        <h1 class="font-display text-4xl font-bold mb-2">Metal Markets</h1>
        <p class="text-surface-400">Live prices for major metals. Sign in for AI forecasts and alerts.</p>
      </div>
      <div v-if="loading" class="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <div v-for="i in 6" :key="i" class="skeleton h-48 rounded-2xl"></div>
      </div>
      <div v-else class="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <div v-for="metal in metals" :key="metal.id" class="p-5 rounded-2xl bg-surface-900 border border-surface-800 hover:border-surface-600 transition-all duration-300">
          <div class="flex items-center gap-3 mb-4">
            <div :class="['w-11 h-11 rounded-xl bg-gradient-to-br flex items-center justify-center text-2xl', metal.bgColor]">{{ metal.icon }}</div>
            <div>
              <p class="font-display font-semibold">{{ metal.name }}</p>
              <p class="text-xs text-surface-500 font-mono">{{ metal.symbol }}</p>
            </div>
          </div>
          <p class="text-2xl font-display font-bold mb-2">${{ metal.currentPrice.toLocaleString('en-US', {minimumFractionDigits:2}) }}</p>
          <span :class="['badge', metal.changePercent >= 0 ? 'badge-green' : 'badge-red']">
            {{ metal.changePercent >= 0 ? '+' : '' }}{{ metal.changePercent.toFixed(2) }}%
          </span>
          <div class="mt-4 pt-4 border-t border-surface-800">
            <p class="text-xs text-surface-500 mb-2">24h range</p>
            <div class="flex justify-between text-xs text-surface-400">
              <span>L: ${{ metal.low24h.toLocaleString() }}</span>
              <span>H: ${{ metal.high24h.toLocaleString() }}</span>
            </div>
          </div>
        </div>
      </div>
      <div class="mt-12 text-center p-8 rounded-2xl bg-surface-900 border border-surface-800">
        <p class="text-xl font-display font-bold mb-2">Get AI-powered forecasts</p>
        <p class="text-surface-400 mb-6">Create a free account to unlock price predictions, alerts, and news sentiment.</p>
        <router-link to="/register" class="btn-primary btn-lg">Start free →</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useMetalsStore } from '@/stores/metals'

const metalsStore = useMetalsStore()
const { metals, loading } = storeToRefs(metalsStore)
onMounted(() => metalsStore.fetchMetals())
</script>
