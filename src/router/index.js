import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const routes = [
  { path: '/', name: 'home', component: () => import('@/pages/HomePage.vue'), meta: { public: true } },
  { path: '/login', name: 'login', component: () => import('@/pages/LoginPage.vue'), meta: { public: true, guestOnly: true } },
  { path: '/register', name: 'register', component: () => import('@/pages/RegisterPage.vue'), meta: { public: true, guestOnly: true } },
  { path: '/metals', name: 'metals-public', component: () => import('@/pages/MetalsPublicPage.vue'), meta: { public: true } },
  {
    path: '/dashboard', name: 'dashboard', component: () => import('@/pages/DashboardPage.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/metal/:id', name: 'metal-detail', component: () => import('@/pages/MetalDetailPage.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/alerts', name: 'alerts', component: () => import('@/pages/AlertsPage.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/settings', name: 'settings', component: () => import('@/pages/SettingsPage.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/profile', name: 'profile', component: () => import('@/pages/ProfilePage.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/admin', name: 'admin', component: () => import('@/pages/AdminPage.vue'),
    meta: { requiresAuth: true, requiresAdmin: true }
  },
  { path: '/:pathMatch(.*)*', name: 'not-found', component: () => import('@/pages/NotFoundPage.vue') }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 })
})

router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()

  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    return next({ name: 'login', query: { redirect: to.fullPath } })
  }

  if (to.meta.requiresAdmin && !authStore.isAdmin) {
    return next({ name: 'dashboard' })
  }

  if (to.meta.guestOnly && authStore.isAuthenticated) {
    return next({ name: 'dashboard' })
  }

  next()
})

export default router
