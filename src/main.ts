import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import PrimeVue from 'primevue/config';
import ToastService from 'primevue/toastservice'
import { i18n } from '@/i18n';
import { dayBudgetPreset } from '@/styles/primeVuePreset';
import Router from "./router";
import { createPinia } from 'pinia'

const app = createApp(App);
const pinia = createPinia()

app
    .use(PrimeVue, {
      theme: {
        preset: dayBudgetPreset,
        options: {
          darkModeSelector: false,
        },
    }
    })
    .use(Router)
    .use(pinia)
    .use(i18n)
    .use(ToastService)
    .mount('#app');
