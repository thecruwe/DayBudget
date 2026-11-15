import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
    {
        path: '/',
        redirect: '/dashboard'
    },
    {
        path: '/login',
        name: 'Login',
        component: () => import('@/views/Auth/LoginView/index.vue'),
        meta: {
            requiresGuest: true  // только для неавторизованных
        }
    },
    {
        path: '/registry',
        name: 'Registry',
        component: () => import('@/views/Auth/RegistryView/index.vue'),
        meta: {
            requiresGuest: true
        }
    },
    {
        path: '/dashboard',
        name: 'Dashboard',
        component: () => import('@/views/Dashboard/DashboardView/index.vue'),
        meta: {
            requiresAuth: true  // требует авторизации
        }
    },
    {
        path: '/onboarding',
        name: 'Onboarding',
        component: () => import('@/views/Onboarding/OnboardingView/index.vue'),
        meta: {
            requiresGuest: true  // требует авторизации
          //   TODO: Временно requiresGuest
        }
      },
    {
        path: '/onboarding/success',
        name: 'OnboardingSuccess',
        component: () => import('@/views/Onboarding/OnboardingSuccessView/index.vue'),
        meta: {
          requiresGuest: true,
        } // как у /onboarding
    }
    // ... другие защищенные маршруты
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

// Навигационные guards
router.beforeEach((to, _from, next) => {
    const isAuthenticated = !!localStorage.getItem('token') // или из стора

    // Если маршрут требует авторизации
    if (to.meta.requiresAuth && !isAuthenticated) {
        next({ name: 'Login' })
        return
    }

    // Если маршрут только для гостей (логин/регистрация)
    if (to.meta.requiresGuest && isAuthenticated) {
        next({ name: 'Dashboard' })
        return
    }

    next()
})

export default router
