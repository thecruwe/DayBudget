import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import PrimeVue from 'primevue/config';
import Router from "./router";
import { createPinia } from 'pinia'

const app = createApp(App);
const pinia = createPinia()

app
    .use(PrimeVue)
    .use(Router)
    .use(pinia)
    .mount('#app');
