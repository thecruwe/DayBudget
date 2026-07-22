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
        component: () => import('../views/auth/LoginPage/index.vue'),
        meta: {
            requiresGuest: true  // только для неавторизованных
        }
    },
    {
        path: '/register',
        name: 'Register',
        component: () => import('../views/auth/RegistryPage/index.vue'),
        meta: {
            requiresGuest: true
        }
    },
    {
        path: '/dashboard',
        name: 'Dashboard',
        component: () => import('../views/dashboard/index.vue'),
        meta: {
            requiresAuth: true  // требует авторизации
        }
    },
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
