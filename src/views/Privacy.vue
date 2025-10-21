<template>
  <div class="pt-24 min-h-screen bg-gray-50 dark:bg-gray-900">
    <!-- Hero Section -->
    <section class="bg-white dark:bg-gray-800">
      <div class="max-w-screen-xl mx-auto px-4 py-16 sm:px-6 lg:px-8 text-center">
        <h1 class="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-5xl md:text-6xl">
          {{ $t("Privacy Policy") }}
        </h1>
        <p class="mt-6 max-w-3xl mx-auto text-xl text-gray-600 dark:text-gray-300">
          {{ $t("Your privacy is important to us") }}
        </p>
      </div>
    </section>

    <!-- Privacy Content -->
    <section class="py-16 bg-gray-50 dark:bg-gray-900">
      <div class="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 md:p-12">

          <!-- Introduction -->
          <div class="mb-8">
            <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              {{ $t("Introduction") }}
            </h2>
            <p class="text-gray-600 dark:text-gray-300 leading-relaxed">
              {{ localizedPrivacyIntro || $t("This Privacy Policy describes how we collect, use, and protect your personal information when you use our platform. We are committed to ensuring that your privacy is protected.") }}
            </p>
          </div>

          <!-- Information We Collect -->
          <div class="mb-8">
            <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              {{ $t("Information We Collect") }}
            </h2>
            <div class="text-gray-600 dark:text-gray-300 leading-relaxed space-y-4">
              <p>{{ $t("We may collect the following information:") }}</p>
              <ul class="list-disc list-inside space-y-2 ml-4">
                <li>{{ $t("Name and contact information including email address") }}</li>
                <li>{{ $t("Demographic information such as preferences and interests") }}</li>
                <li>{{ $t("Course enrollment and progress information") }}</li>
                <li>{{ $t("Payment and billing information") }}</li>
                <li>{{ $t("Technical data including IP address, browser type, and device information") }}</li>
              </ul>
            </div>
          </div>

          <!-- How We Use Information -->
          <div class="mb-8">
            <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              {{ $t("How We Use Your Information") }}
            </h2>
            <div class="text-gray-600 dark:text-gray-300 leading-relaxed space-y-4">
              <p>{{ $t("We use this information to:") }}</p>
              <ul class="list-disc list-inside space-y-2 ml-4">
                <li>{{ $t("Provide and improve our educational services") }}</li>
                <li>{{ $t("Process course enrollments and payments") }}</li>
                <li>{{ $t("Send you course materials and updates") }}</li>
                <li>{{ $t("Personalize your learning experience") }}</li>
                <li>{{ $t("Communicate with you about our services") }}</li>
                <li>{{ $t("Ensure the security and integrity of our platform") }}</li>
              </ul>
            </div>
          </div>

          <!-- Data Security -->
          <div class="mb-8">
            <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              {{ $t("Data Security") }}
            </h2>
            <p class="text-gray-600 dark:text-gray-300 leading-relaxed">
              {{ $t("We are committed to ensuring that your information is secure. We have implemented appropriate physical, electronic, and managerial procedures to safeguard and secure the information we collect online.") }}
            </p>
          </div>

          <!-- Cookies -->
          <div class="mb-8">
            <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              {{ $t("Cookies") }}
            </h2>
            <p class="text-gray-600 dark:text-gray-300 leading-relaxed">
              {{ $t("We use cookies to enhance your experience on our platform. Cookies are small files that are placed on your device to help us provide a better service. You can choose to accept or decline cookies through your browser settings.") }}
            </p>
          </div>

          <!-- Third-Party Services -->
          <div class="mb-8">
            <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              {{ $t("Third-Party Services") }}
            </h2>
            <p class="text-gray-600 dark:text-gray-300 leading-relaxed">
              {{ $t("We may use third-party service providers to help us operate our platform and administer activities on our behalf. These third parties have access to your information only to perform specific tasks on our behalf and are obligated not to disclose or use it for any other purpose.") }}
            </p>
          </div>

          <!-- Your Rights -->
          <div class="mb-8">
            <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              {{ $t("Your Rights") }}
            </h2>
            <div class="text-gray-600 dark:text-gray-300 leading-relaxed space-y-4">
              <p>{{ $t("You have the right to:") }}</p>
              <ul class="list-disc list-inside space-y-2 ml-4">
                <li>{{ $t("Access your personal information") }}</li>
                <li>{{ $t("Correct inaccurate or incomplete information") }}</li>
                <li>{{ $t("Request deletion of your personal information") }}</li>
                <li>{{ $t("Opt-out of marketing communications") }}</li>
                <li>{{ $t("Withdraw consent where we rely on it") }}</li>
              </ul>
            </div>
          </div>

          <!-- Contact Information -->
          <div class="mb-8">
            <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              {{ $t("Contact Us") }}
            </h2>
            <p class="text-gray-600 dark:text-gray-300 leading-relaxed">
              {{ $t("If you have any questions about this Privacy Policy, please contact us at:") }}
            </p>
            <div v-if="websiteSettings" class="mt-4 text-gray-600 dark:text-gray-300">
              <p v-if="websiteSettings.email">
                <span class="font-medium">{{ $t("Email:") }}</span>
                <a :href="`mailto:${websiteSettings.email}`" class="text-blue-600 dark:text-blue-400 hover:underline">
                  {{ websiteSettings.email }}
                </a>
              </p>
              <p v-if="websiteSettings.phone" class="mt-2">
                <span class="font-medium">{{ $t("Phone:") }}</span> {{ websiteSettings.phone }}
              </p>
            </div>
          </div>

          <!-- Last Updated -->
          <div class="pt-8 border-t border-gray-200 dark:border-gray-700">
            <p class="text-sm text-gray-500 dark:text-gray-400">
              {{ $t("Last updated:") }} {{ formatDate(new Date()) }}
            </p>
          </div>

        </div>
      </div>
    </section>

    <!-- Call to Action -->
    <section class="py-16 bg-white dark:bg-gray-800">
      <div class="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="text-3xl font-bold text-gray-900 dark:text-white mb-4">
          {{ $t("Questions About Privacy?") }}
        </h2>
        <p class="text-xl text-gray-600 dark:text-gray-300 mb-8">
          {{ $t("Our team is here to help you understand how we protect your data") }}
        </p>
        <router-link to="/contact"
          class="inline-flex items-center justify-center px-6 py-3 text-base font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:ring-4 focus:ring-blue-300 dark:focus:ring-blue-800">
          {{ $t("Contact Us") }}
          <svg class="ml-2 w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd"></path>
          </svg>
        </router-link>
      </div>
    </section>
  </div>
</template>

<script>
import { ref, onMounted, computed } from 'vue';
import { useI18n } from 'vue-i18n';
import api from '@/services/api';

export default {
  name: 'PrivacyPolicy',
  setup() {
    const { locale } = useI18n();
    const websiteSettings = ref(null);

    // Computed property for localized privacy intro (if added to websiteSettings in the future)
    const localizedPrivacyIntro = computed(() => {
      if (!websiteSettings.value) return '';
      return locale.value === 'ar' && websiteSettings.value.arPrivacyPolicy
        ? websiteSettings.value.arPrivacyPolicy
        : websiteSettings.value.enPrivacyPolicy || '';
    });

    // Format date
    const formatDate = (date) => {
      const options = { year: 'numeric', month: 'long', day: 'numeric' };
      return date.toLocaleDateString(locale.value === 'ar' ? 'ar-EG' : 'en-US', options);
    };

    // Fetch website settings
    const fetchWebsiteSettings = async () => {
      try {
        const response = await api.getWebsiteSettings();
        if (Array.isArray(response.data) && response.data.length > 0) {
          websiteSettings.value = response.data[0];
        } else if (!Array.isArray(response.data)) {
          websiteSettings.value = response.data;
        }
      } catch (error) {
        console.error('Error fetching website settings:', error);
      }
    };

    onMounted(() => {
      fetchWebsiteSettings();
    });

    return {
      websiteSettings,
      localizedPrivacyIntro,
      formatDate
    };
  }
};
</script>
