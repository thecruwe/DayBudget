import { createPinia } from 'pinia'
import { useAuthStore } from '@/stores/modules/auth/index.ts'

export { useAuthStore }

const pinia = createPinia()

export default pinia
