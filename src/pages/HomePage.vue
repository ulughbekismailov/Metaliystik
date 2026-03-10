<template>
  <div class="min-h-screen bg-surface-950 text-white overflow-hidden">
    <!-- Nav -->
    <nav class="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 glass border-b border-surface-800">
      <div class="flex items-center gap-2">
        <div class="w-8 h-8 rounded-lg bg-primary-600 flex items-center justify-center">
          <span class="font-display font-bold text-sm">M</span>
        </div>
        <span class="font-display font-bold text-lg">Metalytics</span>
      </div>
      <div class="flex items-center gap-3">
        <router-link to="/metals" class="text-sm text-surface-400 hover:text-white transition-colors hidden sm:block">Markets</router-link>
        <router-link to="/login" class="btn-ghost btn-sm text-surface-300">Login</router-link>
        <router-link to="/register" class="btn-primary btn-sm">Get Started</router-link>
      </div>
    </nav>

    <!-- Hero -->
    <section class="relative min-h-screen flex items-center justify-center pt-20">
      <div class="absolute inset-0 overflow-hidden">
        <div class="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-600/15 rounded-full blur-3xl"></div>
        <div class="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gold-500/10 rounded-full blur-3xl"></div>
      </div>
      <div class="relative text-center px-4 max-w-4xl mx-auto">
        <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-600/20 border border-primary-500/30 text-primary-400 text-sm mb-8 animate-fade-in">
          <span class="w-2 h-2 bg-primary-400 rounded-full animate-pulse"></span>
          Live prices updating every 60 seconds
        </div>
        <h1 class="font-display text-5xl sm:text-7xl font-bold mb-6 leading-tight animate-slide-up">
          Your personal
          <span class="bg-gradient-to-r from-primary-400 to-primary-300 bg-clip-text text-transparent"> weather forecast</span>
          for metal prices
        </h1>
        <p class="text-xl text-surface-400 mb-10 max-w-2xl mx-auto leading-relaxed animate-slide-up" style="animation-delay:0.1s">
          AI-powered price predictions, real-time alerts, and market intelligence for gold, silver, copper, and more.
        </p>
        <div class="flex flex-wrap gap-4 justify-center animate-slide-up" style="animation-delay:0.2s">
          <router-link to="/register" class="btn-primary btn-lg text-base px-8">
            Start for free →
          </router-link>
          <router-link to="/metals" class="btn-secondary btn-lg text-base px-8 bg-surface-800/50 text-surface-200 border border-surface-700">
            View markets
          </router-link>
        </div>
      </div>
    </section>

    <!-- Live prices ticker -->
    <section class="border-y border-surface-800 py-4 overflow-hidden bg-surface-900/50">
      <div class="flex gap-8 animate-marquee" style="animation: marquee 20s linear infinite;">
        <div v-for="metal in tickerMetals" :key="metal.symbol" class="flex items-center gap-3 whitespace-nowrap flex-shrink-0 px-4">
          <span class="text-xl">{{ metal.icon }}</span>
          <span class="font-mono text-sm font-medium text-surface-200">{{ metal.symbol }}</span>
          <span class="font-mono text-sm text-surface-100">${{ metal.price.toLocaleString('en-US', {minimumFractionDigits:2}) }}</span>
          <span :class="['text-xs font-medium', metal.change >= 0 ? 'text-primary-400' : 'text-red-400']">
            {{ metal.change >= 0 ? '+' : '' }}{{ metal.change.toFixed(2) }}%
          </span>
        </div>
      </div>
    </section>

    <!-- Features -->
    <section class="py-24 px-6 max-w-6xl mx-auto">
      <div class="text-center mb-16">
        <h2 class="font-display text-4xl font-bold mb-4">Everything you need to trade smarter</h2>
        <p class="text-surface-400 text-lg max-w-xl mx-auto">Professional-grade tools, now accessible to everyone.</p>
      </div>
      <div class="grid md:grid-cols-3 gap-6">
        <div v-for="feature in features" :key="feature.title"
          class="p-6 rounded-2xl bg-surface-900 border border-surface-800 hover:border-surface-600 transition-all duration-300 group">
          <div class="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">{{ feature.icon }}</div>
          <h3 class="font-display font-semibold text-lg mb-2">{{ feature.title }}</h3>
          <p class="text-surface-400 text-sm leading-relaxed">{{ feature.description }}</p>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="py-24 px-6 text-center relative overflow-hidden">
      <div class="absolute inset-0 bg-gradient-to-r from-primary-900/20 to-transparent"></div>
      <div class="relative max-w-2xl mx-auto">
        <h2 class="font-display text-4xl font-bold mb-4">Ready to predict the markets?</h2>
        <p class="text-surface-400 mb-8">Join thousands of investors using AI to stay ahead of metal price movements.</p>
        <router-link to="/register" class="btn-primary btn-lg px-10">Create free account</router-link>
      </div>
    </section>

    <!-- Footer -->
    <footer class="border-t border-surface-800 py-8 px-6 text-center text-surface-500 text-sm">
      <p>© 2024 Metalytics. Built for metal market intelligence.</p>
    </footer>
  </div>
</template>

<script setup>
import { mockMetals } from '@/utils/mockData'

const tickerMetals = [...mockMetals, ...mockMetals].map(m => ({
  symbol: m.symbol, icon: m.icon, price: m.currentPrice, change: m.changePercent
}))

const features = [
  { icon: '🤖', title: 'AI Price Forecasting', description: 'Machine learning models trained on decades of metal market data provide tomorrows predictions today.' },
  { icon: '⚡', title: 'Real-Time Alerts', description: 'Get notified instantly via email, Telegram, or in-app when prices hit your targets.' },
  { icon: '📰', title: 'Market Sentiment', description: 'AI-analyzed news with sentiment scoring shows you how headlines impact metal prices.' },
  { icon: '📊', title: 'Interactive Charts', description: 'Professional-grade price charts with historical data going back 90 days.' },
  { icon: '💎', title: 'All Major Metals', description: 'Gold, silver, copper, platinum, palladium, aluminum – all in one dashboard.' },
  { icon: '🔒', title: 'Secure & Private', description: 'Bank-grade JWT authentication with encrypted data storage.' },
]
</script>

<style scoped>
@keyframes marquee {
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}
.animate-marquee { animation: marquee 25s linear infinite; width: max-content; display: flex; }
</style>
