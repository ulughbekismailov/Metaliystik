import dayjs from 'dayjs'
import relativeTime from 'dayjs/plugin/relativeTime'
dayjs.extend(relativeTime)

export const formatPrice = (price, symbol = '$', decimals = 2) => {
  if (price === null || price === undefined) return '—'
  const formatted = Number(price).toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  })
  return `${symbol}${formatted}`
}

export const formatPercent = (value) => {
  if (value === null || value === undefined) return '—'
  const sign = value >= 0 ? '+' : ''
  return `${sign}${Number(value).toFixed(2)}%`
}

export const formatChange = (value) => {
  if (value === null || value === undefined) return '—'
  const sign = value >= 0 ? '+' : ''
  return `${sign}${Number(value).toFixed(2)}`
}

export const formatDate = (date, format = 'MMM DD, YYYY') => {
  return dayjs(date).format(format)
}

export const formatRelative = (date) => {
  return dayjs(date).fromNow()
}

export const formatNumber = (num) => {
  if (num >= 1e12) return `$${(num / 1e12).toFixed(1)}T`
  if (num >= 1e9) return `$${(num / 1e9).toFixed(1)}B`
  if (num >= 1e6) return `$${(num / 1e6).toFixed(1)}M`
  return `$${num.toLocaleString()}`
}

export const isPositive = (value) => Number(value) >= 0

export const confidenceColor = (level) => {
  const map = { high: 'text-primary-500', medium: 'text-gold-500', low: 'text-red-500' }
  return map[level] || 'text-surface-500'
}

export const confidenceIcon = (level) => {
  const map = { high: '✅', medium: '⚠️', low: '🔻' }
  return map[level] || '—'
}

export const sentimentColor = (sentiment) => {
  const map = {
    positive: 'badge-green',
    negative: 'badge-red',
    neutral: 'badge-gray'
  }
  return map[sentiment] || 'badge-gray'
}
