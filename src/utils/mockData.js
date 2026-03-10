import dayjs from 'dayjs'

export const mockMetals = [
  {
    id: 1, symbol: 'XAU', name: 'Gold', color: '#f59e0b', bgColor: 'from-gold-500/20 to-gold-600/5',
    icon: '🥇', unit: 'oz', category: 'precious',
    currentPrice: 2347.85, previousPrice: 2298.40, pricePerGram: 75.49,
    change: 49.45, changePercent: 2.15, volume: '142.3K oz',
    forecast: { tomorrow: 2381.20, threeDays: 2410.50, week: 2455.00, confidence: 'high', trend: 'up' },
    high24h: 2355.30, low24h: 2291.10, marketCap: '$14.8T',
    description: 'The most coveted precious metal, gold serves as both investment and industrial material.',
    isFavorite: true,
  },
  {
    id: 2, symbol: 'XAG', name: 'Silver', color: '#94a3b8', bgColor: 'from-surface-400/20 to-surface-500/5',
    icon: '🥈', unit: 'oz', category: 'precious',
    currentPrice: 29.14, previousPrice: 28.92, pricePerGram: 0.937,
    change: 0.22, changePercent: 0.76, volume: '982.1K oz',
    forecast: { tomorrow: 29.45, threeDays: 30.20, week: 31.80, confidence: 'medium', trend: 'up' },
    high24h: 29.55, low24h: 28.75, marketCap: '$1.6T',
    description: 'Silver bridges precious and industrial metals, with growing demand from solar panels and EVs.',
    isFavorite: true,
  },
  {
    id: 3, symbol: 'XCU', name: 'Copper', color: '#b45309', bgColor: 'from-amber-700/20 to-amber-800/5',
    icon: '🔶', unit: 'lb', category: 'industrial',
    currentPrice: 4.23, previousPrice: 4.31, pricePerGram: 0.00932,
    change: -0.08, changePercent: -1.86, volume: '28.4K t',
    forecast: { tomorrow: 4.18, threeDays: 4.10, week: 4.05, confidence: 'medium', trend: 'down' },
    high24h: 4.35, low24h: 4.19, marketCap: '$380B',
    description: 'The economic bellwether, copper demand signals global industrial activity and EV adoption.',
    isFavorite: false,
  },
  {
    id: 4, symbol: 'XPT', name: 'Platinum', color: '#e2e8f0', bgColor: 'from-slate-300/20 to-slate-400/5',
    icon: '💎', unit: 'oz', category: 'precious',
    currentPrice: 1048.30, previousPrice: 1052.10, pricePerGram: 33.70,
    change: -3.80, changePercent: -0.36, volume: '12.1K oz',
    forecast: { tomorrow: 1041.00, threeDays: 1035.00, week: 1020.00, confidence: 'low', trend: 'down' },
    high24h: 1058.90, low24h: 1041.20, marketCap: '$240B',
    description: 'Rarer than gold, platinum is vital in catalytic converters and emerging hydrogen fuel cells.',
    isFavorite: false,
  },
  {
    id: 5, symbol: 'XPD', name: 'Palladium', color: '#a78bfa', bgColor: 'from-violet-400/20 to-violet-500/5',
    icon: '⚗️', unit: 'oz', category: 'precious',
    currentPrice: 1234.50, previousPrice: 1198.00, pricePerGram: 39.69,
    change: 36.50, changePercent: 3.05, volume: '8.7K oz',
    forecast: { tomorrow: 1268.00, threeDays: 1290.00, week: 1340.00, confidence: 'high', trend: 'up' },
    high24h: 1241.30, low24h: 1193.40, marketCap: '$130B',
    description: 'Critical for automotive catalysts, palladium prices reflect global emissions regulations.',
    isFavorite: false,
  },
  {
    id: 6, symbol: 'XAL', name: 'Aluminum', color: '#38bdf8', bgColor: 'from-sky-400/20 to-sky-500/5',
    icon: '🔵', unit: 'lb', category: 'industrial',
    currentPrice: 1.089, previousPrice: 1.075, pricePerGram: 0.00240,
    change: 0.014, changePercent: 1.30, volume: '185.2K t',
    forecast: { tomorrow: 1.102, threeDays: 1.118, week: 1.145, confidence: 'medium', trend: 'up' },
    high24h: 1.094, low24h: 1.068, marketCap: '$280B',
    description: 'The lightweight champion, aluminum demand is surging with EV production and packaging.',
    isFavorite: false,
  },
]

export const generateHistoricalData = (basePrice, days = 30) => {
  const data = []
  let price = basePrice * 0.92
  for (let i = days; i >= 0; i--) {
    const date = dayjs().subtract(i, 'day')
    price = price * (1 + (Math.random() - 0.48) * 0.025)
    data.push({ date: date.format('MMM DD'), timestamp: date.unix(), price: parseFloat(price.toFixed(2)) })
  }
  return data
}

export const mockNews = [
  {
    id: 1, title: 'Fed signals potential rate cuts in 2024, gold surges past $2,300', sentiment: 'positive',
    summary: 'Federal Reserve officials hinted at three rate cuts this year, boosting safe-haven gold demand significantly.',
    source: 'Bloomberg', url: '#', publishedAt: dayjs().subtract(2, 'hour').format(), metal: 'Gold', metalId: 1,
    readTime: '3 min'
  },
  {
    id: 2, title: 'China copper imports hit 6-month low amid economic uncertainty', sentiment: 'negative',
    summary: 'Chinese copper imports declined for the third consecutive month as industrial output weakens.',
    source: 'Reuters', url: '#', publishedAt: dayjs().subtract(5, 'hour').format(), metal: 'Copper', metalId: 3,
    readTime: '4 min'
  },
  {
    id: 3, title: 'Silver demand expected to hit record in 2024 on solar boom', sentiment: 'positive',
    summary: 'Solar panel manufacturers are forecasting record silver consumption as renewable energy installations accelerate globally.',
    source: 'Financial Times', url: '#', publishedAt: dayjs().subtract(8, 'hour').format(), metal: 'Silver', metalId: 2,
    readTime: '5 min'
  },
  {
    id: 4, title: 'Palladium rallies on tightening Russian supply concerns', sentiment: 'positive',
    summary: 'Sanctions continue to restrict Russian palladium exports, tightening global supply for automotive catalysts.',
    source: 'WSJ', url: '#', publishedAt: dayjs().subtract(12, 'hour').format(), metal: 'Palladium', metalId: 5,
    readTime: '3 min'
  },
  {
    id: 5, title: 'Aluminum inventories at multi-year lows as demand recovers', sentiment: 'positive',
    summary: 'LME aluminum warehouse stocks have dropped to their lowest levels in years, supporting prices.',
    source: 'Kitco', url: '#', publishedAt: dayjs().subtract(1, 'day').format(), metal: 'Aluminum', metalId: 6,
    readTime: '2 min'
  },
  {
    id: 6, title: 'Platinum group metals see institutional buying surge', sentiment: 'positive',
    summary: 'ETF flows into PGM funds reached their highest weekly level, driven by hydrogen economy optimism.',
    source: 'CNBC', url: '#', publishedAt: dayjs().subtract(1, 'day').subtract(3, 'hour').format(), metal: 'Platinum', metalId: 4,
    readTime: '4 min'
  },
]

export const mockAlerts = [
  {
    id: 1, metalId: 1, metalName: 'Gold', metalSymbol: 'XAU',
    type: 'price_above', targetValue: 2400, channel: 'email',
    isActive: true, createdAt: dayjs().subtract(2, 'day').format(), triggeredAt: null,
    description: 'Alert when Gold price exceeds $2,400'
  },
  {
    id: 2, metalId: 2, metalName: 'Silver', metalSymbol: 'XAG',
    type: 'percent_change', targetValue: 5, channel: 'in_app',
    isActive: true, createdAt: dayjs().subtract(1, 'day').format(), triggeredAt: null,
    description: 'Alert on 5% Silver price change'
  },
  {
    id: 3, metalId: 3, metalName: 'Copper', metalSymbol: 'XCU',
    type: 'price_below', targetValue: 4.00, channel: 'telegram',
    isActive: false, createdAt: dayjs().subtract(5, 'day').format(),
    triggeredAt: dayjs().subtract(1, 'day').format(),
    description: 'Alert when Copper falls below $4.00'
  },
]

export const mockAdminStats = {
  totalUsers: 4821,
  activeUsersToday: 312,
  newUsersLastWeek: 148,
  totalAlertsTriggered: 9243,
  predictionAccuracy: 78.4,
  avgSessionMinutes: 12.3,
  recentUsers: [
    { id: 1, name: 'Alex Johnson', email: 'alex@example.com', joinedAt: dayjs().subtract(1, 'hour').format(), isActive: true, alerts: 4 },
    { id: 2, name: 'Maria Garcia', email: 'maria@example.com', joinedAt: dayjs().subtract(3, 'hour').format(), isActive: true, alerts: 7 },
    { id: 3, name: 'James Chen', email: 'james@example.com', joinedAt: dayjs().subtract(6, 'hour').format(), isActive: false, alerts: 2 },
    { id: 4, name: 'Priya Sharma', email: 'priya@example.com', joinedAt: dayjs().subtract(1, 'day').format(), isActive: true, alerts: 11 },
    { id: 5, name: 'Lucas Martin', email: 'lucas@example.com', joinedAt: dayjs().subtract(2, 'day').format(), isActive: true, alerts: 3 },
  ]
}
