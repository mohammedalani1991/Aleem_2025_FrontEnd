<template>
  <div class="bg-white dark:bg-gray-900" :class="{ 'rtl': isRTL }" id="app">
    <NavBar />
    <div class="container mx-auto mt-4 ">
      <router-view />
    </div>
  </div>
</template>

<script>
import NavBar from './components/NavBar.vue';

export default {
  name: 'App',
  components: {
    NavBar,
  },
  computed: {
    isRTL() {
      return this.$i18n.locale === 'ar';
    },
  },
  watch: {
    isRTL(newValue) {
      document.documentElement.setAttribute('dir', newValue ? 'rtl' : 'ltr');
      document.documentElement.setAttribute('lang', newValue ? 'ar' : 'en');
    },
  },
  created() {
    // Set the <html> tag attributes when the app is initialized
    const rtl = this.isRTL; // Reference the computed property
    document.documentElement.setAttribute('dir', rtl ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', rtl ? 'ar' : 'en');
  },
};
</script>

<style>

</style>
