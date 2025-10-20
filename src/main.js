import { createApp } from 'vue';
import App from './App.vue';
import router from './router'; // Import the router
import './assets/tailwind.css'; // Adjust the path if necessary
import { createI18n } from 'vue-i18n';
// Import the locale JSON files
import en from './locales/en.json';
import ar from './locales/ar.json';
import Toast from "vue-toastification";
import { initToast } from './services/toastService';
import "vue-toastification/dist/index.css";
// Create an i18n instance with the messages
const i18n = createI18n({
  locale: 'en', // Set the default locale
  fallbackLocale: 'en', // Fallback in case a translation is missing
  messages: {
    en: en,
    ar: ar
  }
});

// Import the Quill initialization function
const app = createApp(App);
app.use(Toast);
app.use(i18n);
app.use(router); // Use the router

// Initialize toast service with i18n after app is created
initToast(i18n);

app.mount('#app');
