<template>
  <div class="container mx-auto p-4">
    <h1 class="text-2xl font-bold mb-6 text-black dark:text-white">{{ $t("Website Settings") }}</h1>

    <!-- Loading State -->
    <LoadingSpinner v-if="loading" center text="Loading settings..." />

    <!-- Settings Form -->
    <form v-else @submit.prevent="handleSaveSettings" class="space-y-6">

      <!-- Basic Information Section -->
      <div class="bg-white dark:bg-gray-800 shadow-md rounded-lg p-6">
        <h2 class="text-xl font-semibold mb-4 text-gray-900 dark:text-white border-b pb-2">
          {{ $t("Basic Information") }}
        </h2>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <!-- Arabic Name -->
          <div>
            <label for="arName" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
              {{ $t("Arabic Name") }} <span class="text-red-500">*</span>
            </label>
            <input
              v-model="formData.arName"
              type="text"
              id="arName"
              required
              class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
              placeholder="اسم الموقع بالعربية"
            />
          </div>

          <!-- English Name -->
          <div>
            <label for="enName" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
              {{ $t("English Name") }} <span class="text-red-500">*</span>
            </label>
            <input
              v-model="formData.enName"
              type="text"
              id="enName"
              required
              class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
              placeholder="Website Name in English"
            />
          </div>

          <!-- Arabic Description -->
          <div class="md:col-span-2">
            <label for="arDescription" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
              {{ $t("Arabic Description") }}
            </label>
            <textarea
              v-model="formData.arDescription"
              id="arDescription"
              rows="3"
              class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
              placeholder="وصف قصير للموقع بالعربية"
            ></textarea>
          </div>

          <!-- English Description -->
          <div class="md:col-span-2">
            <label for="enDescription" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
              {{ $t("English Description") }}
            </label>
            <textarea
              v-model="formData.enDescription"
              id="enDescription"
              rows="3"
              class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
              placeholder="Short website description in English"
            ></textarea>
          </div>
        </div>
      </div>

      <!-- Logos & Images Section -->
      <div class="bg-white dark:bg-gray-800 shadow-md rounded-lg p-6">
        <h2 class="text-xl font-semibold mb-4 text-gray-900 dark:text-white border-b pb-2">
          {{ $t("Logos & Images") }}
        </h2>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <!-- Small Logo -->
          <div>
            <label for="smallLogo" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
              {{ $t("Small Logo") }} (Navbar)
            </label>
            <input
              v-model="formData.smallLogo"
              type="text"
              id="smallLogo"
              class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
              placeholder="/uploads/logo-small.png"
            />
            <div v-if="formData.smallLogo" class="mt-2">
              <img :src="getImageUrl(formData.smallLogo)" alt="Small Logo Preview" class="h-16 object-contain bg-gray-100 dark:bg-gray-700 p-2 rounded" />
            </div>
          </div>

          <!-- Large Logo -->
          <div>
            <label for="largeLogo" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
              {{ $t("Large Logo") }} (Homepage)
            </label>
            <input
              v-model="formData.largeLogo"
              type="text"
              id="largeLogo"
              class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
              placeholder="/uploads/logo-large.png"
            />
            <div v-if="formData.largeLogo" class="mt-2">
              <img :src="getImageUrl(formData.largeLogo)" alt="Large Logo Preview" class="h-20 object-contain bg-gray-100 dark:bg-gray-700 p-2 rounded" />
            </div>
          </div>

          <!-- Favicon -->
          <div>
            <label for="favicon" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
              {{ $t("Favicon") }}
            </label>
            <input
              v-model="formData.favicon"
              type="text"
              id="favicon"
              class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
              placeholder="/uploads/favicon.ico"
            />
            <div v-if="formData.favicon" class="mt-2">
              <img :src="getImageUrl(formData.favicon)" alt="Favicon Preview" class="h-8 object-contain bg-gray-100 dark:bg-gray-700 p-2 rounded" />
            </div>
          </div>
        </div>
      </div>

      <!-- About Section -->
      <div class="bg-white dark:bg-gray-800 shadow-md rounded-lg p-6">
        <h2 class="text-xl font-semibold mb-4 text-gray-900 dark:text-white border-b pb-2">
          {{ $t("About Us") }}
        </h2>

        <div class="space-y-6">
          <!-- Arabic About -->
          <div>
            <label for="arAbout" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
              {{ $t("Arabic About") }}
            </label>
            <textarea
              v-model="formData.arAbout"
              id="arAbout"
              rows="4"
              class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
              placeholder="معلومات عن المؤسسة بالعربية"
            ></textarea>
          </div>

          <!-- English About -->
          <div>
            <label for="enAbout" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
              {{ $t("English About") }}
            </label>
            <textarea
              v-model="formData.enAbout"
              id="enAbout"
              rows="4"
              class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
              placeholder="About us information in English"
            ></textarea>
          </div>
        </div>
      </div>

      <!-- Story Section -->
      <div class="bg-white dark:bg-gray-800 shadow-md rounded-lg p-6">
        <h2 class="text-xl font-semibold mb-4 text-gray-900 dark:text-white border-b pb-2">
          {{ $t("Our Story") }}
        </h2>

        <div class="space-y-6">
          <!-- Arabic Story -->
          <div>
            <label for="arStory" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
              {{ $t("Arabic Story") }}
            </label>
            <textarea
              v-model="formData.arStory"
              id="arStory"
              rows="4"
              class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
              placeholder="قصة المؤسسة بالعربية"
            ></textarea>
          </div>

          <!-- English Story -->
          <div>
            <label for="enStory" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
              {{ $t("English Story") }}
            </label>
            <textarea
              v-model="formData.enStory"
              id="enStory"
              rows="4"
              class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
              placeholder="Our story in English"
            ></textarea>
          </div>
        </div>
      </div>

      <!-- Mission Section -->
      <div class="bg-white dark:bg-gray-800 shadow-md rounded-lg p-6">
        <h2 class="text-xl font-semibold mb-4 text-gray-900 dark:text-white border-b pb-2">
          {{ $t("Mission") }}
        </h2>

        <div class="space-y-6">
          <!-- Arabic Mission -->
          <div>
            <label for="arMission" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
              {{ $t("Arabic Mission") }}
            </label>
            <textarea
              v-model="formData.arMission"
              id="arMission"
              rows="3"
              class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
              placeholder="مهمتنا بالعربية"
            ></textarea>
          </div>

          <!-- English Mission -->
          <div>
            <label for="enMission" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
              {{ $t("English Mission") }}
            </label>
            <textarea
              v-model="formData.enMission"
              id="enMission"
              rows="3"
              class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
              placeholder="Our mission in English"
            ></textarea>
          </div>
        </div>
      </div>

      <!-- Values Section -->
      <div class="bg-white dark:bg-gray-800 shadow-md rounded-lg p-6">
        <h2 class="text-xl font-semibold mb-4 text-gray-900 dark:text-white border-b pb-2">
          {{ $t("Core Values") }}
        </h2>

        <div class="space-y-6">
          <!-- Arabic Values -->
          <div>
            <label for="arValues" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
              {{ $t("Arabic Values") }}
            </label>
            <textarea
              v-model="formData.arValues"
              id="arValues"
              rows="4"
              class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
              placeholder="قيمنا بالعربية"
            ></textarea>
          </div>

          <!-- English Values -->
          <div>
            <label for="enValues" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
              {{ $t("English Values") }}
            </label>
            <textarea
              v-model="formData.enValues"
              id="enValues"
              rows="4"
              class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
              placeholder="Our values in English"
            ></textarea>
          </div>
        </div>
      </div>

      <!-- Contact Information Section -->
      <div class="bg-white dark:bg-gray-800 shadow-md rounded-lg p-6">
        <h2 class="text-xl font-semibold mb-4 text-gray-900 dark:text-white border-b pb-2">
          {{ $t("Contact Information") }}
        </h2>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <!-- Email -->
          <div>
            <label for="email" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
              {{ $t("Email") }}
            </label>
            <input
              v-model="formData.email"
              type="email"
              id="email"
              class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
              placeholder="info@example.com"
            />
          </div>

          <!-- Phone -->
          <div>
            <label for="phone" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
              {{ $t("Phone") }}
            </label>
            <input
              v-model="formData.phone"
              type="tel"
              id="phone"
              class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
              placeholder="+1234567890"
            />
          </div>

          <!-- Work Hours -->
          <div class="md:col-span-2">
            <label for="workHours" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
              {{ $t("Work Hours") }}
            </label>
            <input
              v-model="formData.workHours"
              type="text"
              id="workHours"
              class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
              placeholder="Mon-Fri: 9:00 AM - 5:00 PM"
            />
          </div>

          <!-- Arabic Address -->
          <div class="md:col-span-2">
            <label for="arAddress" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
              {{ $t("Arabic Address") }}
            </label>
            <textarea
              v-model="formData.arAddress"
              id="arAddress"
              rows="2"
              class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
              placeholder="العنوان بالعربية"
            ></textarea>
          </div>

          <!-- English Address -->
          <div class="md:col-span-2">
            <label for="enAddress" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
              {{ $t("English Address") }}
            </label>
            <textarea
              v-model="formData.enAddress"
              id="enAddress"
              rows="2"
              class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
              placeholder="Address in English"
            ></textarea>
          </div>
        </div>
      </div>

      <!-- Social Media Section -->
      <div class="bg-white dark:bg-gray-800 shadow-md rounded-lg p-6">
        <h2 class="text-xl font-semibold mb-4 text-gray-900 dark:text-white border-b pb-2">
          {{ $t("Social Media") }}
        </h2>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <!-- Facebook -->
          <div>
            <label for="facebookUrl" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
              {{ $t("Facebook URL") }}
            </label>
            <input
              v-model="formData.facebookUrl"
              type="url"
              id="facebookUrl"
              class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
              placeholder="https://facebook.com/yourpage"
            />
          </div>

          <!-- Twitter -->
          <div>
            <label for="twitterUrl" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
              {{ $t("Twitter URL") }}
            </label>
            <input
              v-model="formData.twitterUrl"
              type="url"
              id="twitterUrl"
              class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
              placeholder="https://twitter.com/yourhandle"
            />
          </div>

          <!-- Instagram -->
          <div>
            <label for="instagramUrl" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
              {{ $t("Instagram URL") }}
            </label>
            <input
              v-model="formData.instagramUrl"
              type="url"
              id="instagramUrl"
              class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
              placeholder="https://instagram.com/yourhandle"
            />
          </div>

          <!-- LinkedIn -->
          <div>
            <label for="linkedInUrl" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
              {{ $t("LinkedIn URL") }}
            </label>
            <input
              v-model="formData.linkedInUrl"
              type="url"
              id="linkedInUrl"
              class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
              placeholder="https://linkedin.com/company/yourcompany"
            />
          </div>

          <!-- YouTube -->
          <div>
            <label for="youTubeUrl" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
              {{ $t("YouTube URL") }}
            </label>
            <input
              v-model="formData.youTubeUrl"
              type="url"
              id="youTubeUrl"
              class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
              placeholder="https://youtube.com/yourchannel"
            />
          </div>
        </div>
      </div>

      <!-- SEO Section -->
      <div class="bg-white dark:bg-gray-800 shadow-md rounded-lg p-6">
        <h2 class="text-xl font-semibold mb-4 text-gray-900 dark:text-white border-b pb-2">
          {{ $t("SEO Settings") }}
        </h2>

        <div class="space-y-6">
          <!-- Meta Keywords -->
          <div>
            <label for="metaKeywords" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
              {{ $t("Meta Keywords") }}
            </label>
            <input
              v-model="formData.metaKeywords"
              type="text"
              id="metaKeywords"
              class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
              placeholder="elearning, courses, education, online learning"
            />
          </div>

          <!-- Meta Description -->
          <div>
            <label for="metaDescription" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
              {{ $t("Meta Description") }}
            </label>
            <textarea
              v-model="formData.metaDescription"
              id="metaDescription"
              rows="3"
              class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
              placeholder="Description for search engines (150-160 characters)"
            ></textarea>
          </div>
        </div>
      </div>

      <!-- Footer Section -->
      <div class="bg-white dark:bg-gray-800 shadow-md rounded-lg p-6">
        <h2 class="text-xl font-semibold mb-4 text-gray-900 dark:text-white border-b pb-2">
          {{ $t("Footer") }}
        </h2>

        <div class="space-y-6">
          <!-- Arabic Footer Text -->
          <div>
            <label for="arFooterText" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
              {{ $t("Arabic Footer Text") }}
            </label>
            <textarea
              v-model="formData.arFooterText"
              id="arFooterText"
              rows="2"
              class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
              placeholder="نص الفوتر بالعربية"
            ></textarea>
          </div>

          <!-- English Footer Text -->
          <div>
            <label for="enFooterText" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
              {{ $t("English Footer Text") }}
            </label>
            <textarea
              v-model="formData.enFooterText"
              id="enFooterText"
              rows="2"
              class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
              placeholder="Footer text in English"
            ></textarea>
          </div>
        </div>
      </div>

      <!-- Save Button -->
      <div class="flex justify-end gap-4">
        <BaseButton
          type="submit"
          variant="primary"
          :disabled="saving"
          class="min-w-[120px]"
        >
          <template #icon v-if="saving">
            <svg class="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          </template>
          {{ saving ? $t("Saving...") : $t("Save Settings") }}
        </BaseButton>
      </div>
    </form>
  </div>
</template>

<script>
import BaseButton from '@/components/BaseButton.vue';
import LoadingSpinner from '@/components/LoadingSpinner.vue';
import api from '@/services/api';
import { useToast } from 'vue-toastification';
import { getImageUrl } from '@/utils/imageHelper';

export default {
  name: 'AdminWebsiteSettings',
  components: {
    BaseButton,
    LoadingSpinner
  },
  setup() {
    const toast = useToast();
    return { toast };
  },
  data() {
    return {
      loading: false,
      saving: false,
      formData: {
        id: 1,
        arName: '',
        enName: '',
        arAbout: '',
        enAbout: '',
        arStory: '',
        enStory: '',
        arMission: '',
        enMission: '',
        arValues: '',
        enValues: '',
        workHours: '',
        smallLogo: '',
        largeLogo: '',
        favicon: '',
        facebookUrl: '',
        twitterUrl: '',
        instagramUrl: '',
        linkedInUrl: '',
        youTubeUrl: '',
        email: '',
        phone: '',
        arAddress: '',
        enAddress: '',
        arDescription: '',
        enDescription: '',
        arFooterText: '',
        enFooterText: '',
        metaKeywords: '',
        metaDescription: '',
      }
    };
  },
  created() {
    this.fetchSettings();
  },
  methods: {
    async fetchSettings() {
      this.loading = true;
      try {
        const response = await api.getWebsiteSettings();
        if (response.data && response.data.length > 0) {
          // Get the first (and only) settings record
          this.formData = { ...response.data[0] };
        }
      } catch (error) {
        console.error('Error fetching settings:', error);
        this.toast.error('Failed to load website settings');
      } finally {
        this.loading = false;
      }
    },

    async handleSaveSettings() {
      this.saving = true;
      try {
        await api.updateWebsiteSettings(this.formData.id, this.formData);
        this.toast.success('Website settings updated successfully!');
      } catch (error) {
        console.error('Error saving settings:', error);
        this.toast.error('Failed to save website settings');
      } finally {
        this.saving = false;
      }
    },

    getImageUrl
  }
};
</script>

<style scoped>
/* Add any custom styles if needed */
</style>
