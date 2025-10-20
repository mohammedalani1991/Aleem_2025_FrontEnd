<template>
  <div class="relative inline-block w-28">
    <!-- Conditionally show only the opposite language link -->
    <a
      v-if="currentLocale === 'ar'"
      href="#"
      @click="changeLanguage('en')"
      class="px-2 py-1 rounded-md text-black hover:text-blue-500 transition-colors duration-200 dark:text-white dark:hover:text-blue-500"
    >
      En
    </a>
    <a
      v-if="currentLocale === 'en'"
      href="#"
      @click="changeLanguage('ar')"
      class="px-2 py-1 rounded-md text-black hover:text-blue-500 transition-colors duration-200 dark:text-white dark:hover:text-blue-500"
    >
      عربي
    </a>
  </div>
</template>

<script>
export default {
  data() {
    return {
      currentLocale: '',
    };
  },
  created() {
    // Load the saved language from localStorage or default to the current locale
    const savedLocale = localStorage.getItem('selectedLanguage');
    this.currentLocale = savedLocale ? savedLocale : this.$i18n.locale;
    this.$i18n.locale = this.currentLocale;
  },
  methods: {
    changeLanguage(locale) {
      // Update the locale in i18n and save it in localStorage
      this.currentLocale = locale;
      this.$i18n.locale = locale;
      localStorage.setItem('selectedLanguage', locale);
    }
  }
};

</script>

<style scoped>
/* No additional custom styles for now */
</style>
