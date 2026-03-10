# Metalytics 🏅

AI-Powered Metal Price Prediction Platform

## Quick Start

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Demo Login

- **Any email/password** → Regular user
- **admin@demo.com** → Admin access

## Tech Stack

- Vue 3 + Composition API
- Pinia (state management)
- Tailwind CSS (styling)
- Axios (HTTP client)
- Chart.js via vue-chartjs
- Heroicons

## Features

- 📊 Live metal prices (Gold, Silver, Copper, Platinum, Palladium, Aluminum)
- 🤖 AI price forecasts with confidence levels
- 🔔 Price alerts (in-app, email, Telegram)
- 📰 Market news with sentiment analysis
- 📈 Interactive price charts (7D / 30D / 90D)
- 🌙 Dark mode support
- 🛡️ Admin panel with analytics
- 📱 Fully responsive

## Backend Integration

Replace mock data in `src/utils/mockData.js` and update API calls in stores to connect to real backend:

- `POST /api/auth/login/` — Login
- `POST /api/auth/register/` — Register
- `GET /api/metals` — List metals
- `GET /api/metals/:id` — Metal detail
- `GET/POST/PUT/DELETE /api/alerts/` — Alerts CRUD
- `GET /api/news` — News feed
- `GET /api/admin/stats` — Admin stats

## Project Structure

```
src/
├── assets/       # CSS
├── components/   # Reusable components
│   ├── layout/   # AppSidebar, AppHeader, AppLayout
│   ├── metal/    # MetalCard, PriceChart, ForecastSection, AlertForm
│   ├── dashboard/ # NewsWidget
│   ├── alerts/   # AlertItem
│   ├── admin/    # AdminStatCard
│   └── common/   # EmptyState, ConfirmModal, StatCard, LoadingSkeleton
├── composables/  # useMetalData, useAlerts
├── pages/        # All route pages
├── router/       # Vue Router config
├── stores/       # Pinia stores
└── utils/        # api.js, formatters.js, mockData.js
```
