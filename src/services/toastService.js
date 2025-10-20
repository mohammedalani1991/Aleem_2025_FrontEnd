// src/services/toastService.js
import { useToast } from 'vue-toastification';

let toastInstance;
let i18nInstance;

export const initToast = (i18n) => {
  toastInstance = useToast();
  i18nInstance = i18n;
};

// Helper function to translate message
const translateMessage = (message) => {
  if (!i18nInstance) {
    return message;
  }

  // Check if message is a translation key
  const translated = i18nInstance.global.t(message);

  // If translation returns the same key, it means no translation exists, return original message
  return translated !== message ? translated : message;
};

export const showToast = {
  success: (message) => {
    const translatedMessage = translateMessage(message);
    toastInstance?.success(translatedMessage);
  },
  error: (message) => {
    const translatedMessage = translateMessage(message);
    toastInstance?.error(translatedMessage);
  },
  info: (message) => {
    const translatedMessage = translateMessage(message);
    toastInstance?.info(translatedMessage);
  },
  warning: (message) => {
    const translatedMessage = translateMessage(message);
    toastInstance?.warning(translatedMessage);
  },

};
