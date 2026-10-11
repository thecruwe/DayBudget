import { defineStore } from 'pinia';
import type { User } from "@/stores/modules/auth/types.ts";
import { computed, ref } from "vue";

export const useAuthStore = defineStore('DB_AUTH', () => {
    const user = ref<User | null>(null);
    const token = ref<string | null>(localStorage.getItem('token') || null);
    const loading = ref<boolean>(false);
    const error = ref<string | null>(null);

    const isAuthenticated = computed<boolean>(() => {
        return !!token.value && !!user.value
    })

    const userName = computed<string>(() => {
        return user.value?.name || 'Гость'
    })

    const userEmail = computed<string>(() => {
        return user.value?.email || ''
    })

    const login = async (email: string, _password: string): Promise<void> => {
        loading.value = true
        error.value = null

        try {
            // TODO: заменить на реальный API вызов после DB-04
            const response = await new Promise<{ user: User; token: string }>((resolve) => {
                setTimeout(() => {
                    resolve({
                        user: {
                          id: '1',
                          email,
                          name: 'Пользователь',
                        },
                        token: 'fake-jwt-token'
                    })
                }, 1000)
            })

            user.value = response.user
            token.value = response.token
            localStorage.setItem('token', token.value)
        } catch (err) {
            error.value = err instanceof Error ? err.message : 'Ошибка входа'
            throw err
        } finally {
            loading.value = false
        }
    }

    const register = async ({
      name,
      email,
      password: _password,
    }:{
      name: string,
      email: string,
      password: string,
  }): Promise<void> => {
        loading.value = true
        error.value = null

        try {
            // TODO: заменить на реальный API вызов после DB-04
            const response = await new Promise<{ user: User; token: string }>((resolve) => {
                setTimeout(() => {
                    resolve({
                        user: { id: '1', email, name },
                        token: 'fake-jwt-token'
                    })
                }, 1000)
            })

            user.value = response.user
            token.value = response.token
            localStorage.setItem('token', token.value)
        } catch (err) {
            error.value = err instanceof Error ? err.message : 'Ошибка регистрации'
            throw err
        } finally {
            loading.value = false
        }
    }

    const logout = (): void => {
        user.value = null
        token.value = null
        localStorage.removeItem('token')
    }

    const checkAuth = (): void => {
        const savedToken = localStorage.getItem('token')
        if (savedToken) {
            token.value = savedToken
            // TODO: после DB-04 - запрос на получение данных пользователя
            // Пока ставим заглушку
            user.value = {
                id: '1',
                email: 'user@example.com',
                name: 'Пользователь'
            }
        }
    }

    return {
        // State
        user,
        token,
        loading,
        error,
        isAuthenticated,
        userName,
        userEmail,

        login,
        register,
        logout,
        checkAuth
    }
});
