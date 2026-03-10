<script setup>
import { RouterLink } from 'vue-router'
import PublicLayout from '@/layouts/PublicLayout.vue'
import MetalCard from '@/components/common/MetalCard.vue'
import { TrendingUp, Zap, Bell, ShieldCheck, ChevronRight, ArrowRight, BarChart3 } from 'lucide-vue-next'
import { METALS } from '@/utils/mockData'

const featuredMetals = METALS.slice(0, 3)

const features = [
  {
    icon: Zap,
    title: 'AI-Powered Predictions',
    description: 'Our machine learning models analyze thousands of data points to deliver accurate price forecasts with confidence scoring.',
    color: 'text-gold-400',
    bg: 'bg-gold-500/10',
  },
  {
    icon: Bell,
    title: 'Smart Alerts',
    description: 'Get notified instantly when metals reach your target prices via in-app, email, or Telegram notifications.',
    color: 'text-blue-400',
    bg: 'bg-blue-500/10',
  },
  {
    icon: TrendingUp,
    title: 'Real-Time Data',
    description: 'Live prices updated every minute across precious and industrial metals with interactive historical charts.',
    color: 'text-green-400',
    bg: 'bg-green-500/10',
  },
  {
    icon: ShieldCheck,
    title: 'Investor-Grade Insights',
    description: 'Sentiment analysis on market news, macroeconomic indicators, and related asset correlations.',
    color: 'text-purple-400',
    bg: 'bg-purple-500/10',
  },
]

const stats = [
  { value: '98.2%', label: 'Uptime' },
  { value: '12K+', label: 'Active Users' },
  { value: '78%', label: 'Forecast Accuracy' },
  { value: '6', label: 'Metals Tracked' },
]
</script>

<template>
  <PublicLayout>
    <!-- Hero -->
    <section class="relative min-h-screen flex items-center overflow-hidden bg-grid">
      <!-- Background glow orbs -->
      <div class="absolute top-1/4 left-1/4 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl pointer-events-none" />
      <div class="absolute bottom-1/4 right-1/4 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 w-full">
        <div class="max-w-3xl">
          <!-- Badge -->
          <div class="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/20 text-gold-400 text-xs font-display font-600 mb-8">
            <Zap class="w-3.5 h-3.5" />
            AI-Powered Metal Intelligence Platform
          </div>

          <!-- Headline -->
          <h1 class="font-display font-800 text-5xl sm:text-6xl lg:text-7xl text-slate-100 leading-tight tracking-tight mb-6">
            Your personal<br />
            <span class="text-gradient-gold">weather forecast</span><br />
            for metal prices
          </h1>

          <p class="font-body text-slate-400 text-lg sm:text-xl leading-relaxed mb-10 max-w-xl">
            Metalytics delivers AI-driven price predictions for gold, silver, copper and more.
            Simple, accurate, and always at your fingertips.
          </p>

          <div class="flex flex-wrap gap-3">
            <RouterLink to="/register" class="btn-primary text-base px-6 py-3">
              Start for Free
              <ArrowRight class="w-4 h-4" />
            </RouterLink>
            <RouterLink to="/metals" class="btn-secondary text-base px-6 py-3">
              View Markets
            </RouterLink>
          </div>

          <!-- Stats -->
          <div class="flex flex-wrap gap-8 mt-14 pt-8 border-t border-slate-800/50">
            <div v-for="stat in stats" :key="stat.label">
              <div class="font-display font-800 text-2xl text-slate-100">{{ stat.value }}</div>
              <div class="text-xs text-slate-500 mt-0.5">{{ stat.label }}</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Features -->
    <section class="py-24 bg-slate-900/50 border-y border-slate-800">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="font-display font-800 text-4xl text-slate-100 mb-4">
            Everything you need to trade smarter
          </h2>
          <p class="text-slate-400 font-body text-lg max-w-xl mx-auto">
            From AI forecasts to instant alerts, Metalytics gives you the edge in metal markets.
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div
            v-for="feature in features"
            :key="feature.title"
            class="card hover:border-slate-700 transition-all duration-300 group"
          >
            <div :class="['w-10 h-10 rounded-xl flex items-center justify-center mb-4', feature.bg]">
              <component :is="feature.icon" :class="['w-5 h-5', feature.color]" />
            </div>
            <h3 class="font-display font-700 text-lg text-slate-100 mb-2">{{ feature.title }}</h3>
            <p class="text-slate-400 font-body text-sm leading-relaxed">{{ feature.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Live Markets Preview -->
    <section class="py-24">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between mb-10">
          <div>
            <h2 class="section-title">Live Markets</h2>
            <p class="section-subtitle">Real-time prices with AI forecasts</p>
          </div>
          <RouterLink to="/metals" class="btn-ghost text-sm">
            View All <ChevronRight class="w-4 h-4" />
          </RouterLink>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          <MetalCard
            v-for="metal in featuredMetals"
            :key="metal.id"
            :metal="metal"
          />
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="py-24 bg-slate-900/50 border-t border-slate-800">
      <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div class="w-16 h-16 rounded-2xl bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center mx-auto mb-8 shadow-glow-gold">
          <BarChart3 class="w-8 h-8 text-slate-950" />
        </div>
        <h2 class="font-display font-800 text-4xl text-slate-100 mb-4">
          Ready to predict the market?
        </h2>
        <p class="text-slate-400 font-body text-lg mb-8">
          Join thousands of investors and traders using Metalytics to stay ahead.
        </p>
        <RouterLink to="/register" class="btn-primary text-base px-8 py-3">
          Create Free Account
          <ArrowRight class="w-4 h-4" />
        </RouterLink>
      </div>
    </section>

    <!-- Footer -->
    <footer class="border-t border-slate-800 py-8">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div class="flex items-center gap-2">
          <BarChart3 class="w-4 h-4 text-gold-400" />
          <span class="font-display font-700 text-slate-400 text-sm">Metalytics</span>
        </div>
        <p class="text-xs text-slate-600">© 2024 Metalytics. AI Metal Intelligence Platform.</p>
      </div>
    </footer>
  </PublicLayout>
</template>
