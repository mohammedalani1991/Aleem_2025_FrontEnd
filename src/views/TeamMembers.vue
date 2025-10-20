<template>
  <div class="pt-24 min-h-screen bg-gray-50 dark:bg-gray-900">
    <div class="max-w-screen-xl mx-auto px-6 pb-12">
      <!-- Header -->
      <div class="text-center mb-12">
        <h1 class="text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
          {{ $t("Meet Our Team") }}
        </h1>
        <p class="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
        </p>
      </div>

      <!-- Loading State -->
      <LoadingSpinner v-if="loading" center text="Loading team members..." />

      <!-- Team Members Grid -->
      <div v-else-if="teamMembers.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        <div
          v-for="member in teamMembers"
          :key="member.id"
          class="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
        >
          <!-- Image -->
          <div class="relative h-72 bg-gradient-to-br from-blue-400 to-purple-500 dark:from-blue-600 dark:to-purple-700">
            <img
              v-if="member.imageUrl"
              :src="getImageUrl(member.imageUrl)"
              :alt="member.name"
              class="w-full h-full object-cover"
            />
            <div v-else class="w-full h-full flex items-center justify-center">
              <svg class="w-32 h-32 text-white opacity-50" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                <path fill-rule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clip-rule="evenodd"></path>
              </svg>
            </div>
          </div>

          <!-- Content -->
          <div class="p-6">
            <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-2 text-center">
              {{ getLocalizedField(member, 'name') }}
            </h3>
            <p class="text-sm text-blue-600 dark:text-blue-400 font-semibold mb-4 text-center uppercase tracking-wide">
              {{ getLocalizedField(member, 'title') }}
            </p>
            <p v-if="getLocalizedField(member, 'bio')" class="text-gray-700 dark:text-gray-300 text-sm text-center leading-relaxed">
              {{ getLocalizedField(member, 'bio') }}
            </p>
          </div>
        </div>
      </div>

      <!-- Empty State -->
      <div v-else class="text-center py-20">
        <svg class="mx-auto h-32 w-32 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
        </svg>
        <h3 class="mt-4 text-2xl font-medium text-gray-900 dark:text-white">
          {{ $t("No team members yet") }}
        </h3>
        <p class="mt-2 text-lg text-gray-500 dark:text-gray-400">
          {{ $t("Check back soon to meet our amazing team!") }}
        </p>
      </div>
    </div>
  </div>
</template>

<script>
import LoadingSpinner from '@/components/LoadingSpinner.vue';
import api from '@/services/api';
import { getImageUrl } from '@/utils/imageHelper';

export default {
  name: 'TeamMembers',
  components: {
    LoadingSpinner
  },
  data() {
    return {
      loading: false,
      teamMembers: []
    };
  },
  created() {
    this.fetchTeamMembers();
  },
  methods: {
    async fetchTeamMembers() {
      this.loading = true;
      try {
        const response = await api.getTeamMembers();
        this.teamMembers = response.data;
      } catch (error) {
        console.error('Error fetching team members:', error);
      } finally {
        this.loading = false;
      }
    },

    getLocalizedField(member, field) {
      // Check if we have i18n and current locale
      const locale = this.$i18n?.locale || 'en';
      const isArabic = locale === 'ar';

      // Map field names to their English versions
      const enFieldMap = {
        name: 'enName',
        title: 'enTitle',
        bio: 'enBio'
      };

      // Return Arabic field if locale is Arabic and it exists, otherwise return English field
      if (isArabic && member[field]) {
        return member[field];
      }

      // Return English field if it exists, otherwise fallback to Arabic field
      const enField = enFieldMap[field];
      return member[enField] || member[field] || '';
    },

    getImageUrl
  }
};
</script>

<style scoped>
/* Additional custom styles if needed */
</style>
