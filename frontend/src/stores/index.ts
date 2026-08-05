import { createPinia } from 'pinia'
import { useAuthStore } from '@/stores/modules/auth'

export { useAuthStore }

const pinia = createPinia()

export default pinia
