<template>
  <div class="pt-24 min-h-screen bg-gray-50 dark:bg-gray-900">
    <!-- Hero Section -->
    <section class="bg-white dark:bg-gray-800">
      <div class="max-w-screen-xl mx-auto px-4 py-16 sm:px-6 lg:px-8 text-center">
        <h1 class="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-5xl md:text-6xl">
          {{ $t("About") }} {{ platformName || $t("Aleem Platform") }}
        </h1>
        <p class="mt-6 max-w-3xl mx-auto text-xl text-gray-600 dark:text-gray-300">
          {{ localizedAbout || $t("Empowering learners worldwide with quality education accessible to everyone, anytime, anywhere.") }}
        </p>
      </div>
    </section>

    <!-- Our Story Section -->
    <section v-if="localizedStory" class="py-16 bg-gray-50 dark:bg-gray-900">
      <div class="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
          <div class="mb-8 lg:mb-0">
            <h2 class="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              {{ $t("Our Story") }}
            </h2>
            <div class="text-gray-600 dark:text-gray-300 leading-relaxed whitespace-pre-line">
              {{ localizedStory }}
            </div>
          </div>
          <div class="rounded-lg overflow-hidden shadow-xl">
            <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1471&q=80"
                 alt="Students learning"
                 class="w-full h-full object-cover">
          </div>
        </div>
      </div>
    </section>

    <!-- Mission & Vision Section -->
    <section class="py-16 bg-white dark:bg-gray-800">
      <div class="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid md:grid-cols-2 gap-8">
          <!-- Mission -->
          <div class="bg-blue-50 dark:bg-gray-700 rounded-lg p-8">
            <div class="flex items-center mb-4">
              <div class="flex items-center justify-center w-12 h-12 bg-blue-600 rounded-lg">
                <svg class="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z"></path>
                </svg>
              </div>
              <h3 class="ml-4 text-2xl font-bold text-gray-900 dark:text-white">{{ $t("Our Mission") }}</h3>
            </div>
            <p class="text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-line">
              {{ localizedMission || $t("To democratize education by providing accessible, affordable, and high-quality learning opportunities that empower individuals to achieve their personal and professional goals.") }}
            </p>
          </div>

          <!-- Vision -->
          <div class="bg-purple-50 dark:bg-gray-700 rounded-lg p-8">
            <div class="flex items-center mb-4">
              <div class="flex items-center justify-center w-12 h-12 bg-purple-600 rounded-lg">
                <svg class="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 12a2 2 0 100-4 2 2 0 000 4z"></path>
                  <path fill-rule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clip-rule="evenodd"></path>
                </svg>
              </div>
              <h3 class="ml-4 text-2xl font-bold text-gray-900 dark:text-white">{{ $t("Our Vision") }}</h3>
            </div>
            <p class="text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-line">
              {{ localizedMission || $t("To be the leading global platform for lifelong learning, fostering a community where knowledge knows no boundaries and every learner can reach their full potential.") }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Statistics Section -->
    <section class="py-16 bg-blue-600 dark:bg-blue-800">
      <div class="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div class="text-4xl md:text-5xl font-extrabold text-white mb-2">10,000+</div>
            <div class="text-blue-100">{{ $t("Active Students") }}</div>
          </div>
          <div>
            <div class="text-4xl md:text-5xl font-extrabold text-white mb-2">500+</div>
            <div class="text-blue-100">{{ $t("Courses Available") }}</div>
          </div>
          <div>
            <div class="text-4xl md:text-5xl font-extrabold text-white mb-2">200+</div>
            <div class="text-blue-100">{{ $t("Expert Instructors") }}</div>
          </div>
          <div>
            <div class="text-4xl md:text-5xl font-extrabold text-white mb-2">95%</div>
            <div class="text-blue-100">{{ $t("Completion Rate") }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Our Values Section -->
    <section v-if="localizedValues" class="py-16 bg-gray-50 dark:bg-gray-900">
      <div class="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="text-3xl font-bold text-gray-900 dark:text-white mb-4">{{ $t("Our Core Values") }}</h2>
          <p class="text-xl text-gray-600 dark:text-gray-300">{{ $t("The principles that guide everything we do") }}</p>
        </div>

        <div class="text-gray-600 dark:text-gray-300 leading-relaxed whitespace-pre-line max-w-4xl mx-auto">
          {{ localizedValues }}
        </div>
      </div>
    </section>

    <!-- Team Section -->
    <section v-if="teamMembers.length > 0" class="py-16 bg-white dark:bg-gray-800">
      <div class="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="text-3xl font-bold text-gray-900 dark:text-white mb-4">{{ $t("Meet Our Team") }}</h2>
          <p class="text-xl text-gray-600 dark:text-gray-300">{{ $t("Passionate individuals dedicated to your learning success") }}</p>
        </div>

        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div v-for="member in teamMembers" :key="member.id" class="text-center">
            <!-- Team Member Image or Avatar -->
            <div v-if="member.imageUrl" class="w-32 h-32 rounded-full mx-auto mb-4 overflow-hidden shadow-lg">
              <img :src="getImageUrl(member.imageUrl)" :alt="getLocalizedField(member, 'name')" class="w-full h-full object-cover">
            </div>
            <div v-else class="w-32 h-32 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-3xl font-bold shadow-lg mx-auto mb-4">
              {{ getInitials(getLocalizedField(member, 'name')) }}
            </div>
            <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-1">{{ getLocalizedField(member, 'name') }}</h3>
            <p class="text-blue-600 dark:text-blue-400 mb-2">{{ getLocalizedField(member, 'title') }}</p>
            <p v-if="getLocalizedField(member, 'bio')" class="text-sm text-gray-600 dark:text-gray-400">{{ getLocalizedField(member, 'bio') }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Call to Action Section -->
    <section class="py-16 bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-800 dark:to-purple-800">
      <div class="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 class="text-3xl md:text-4xl font-bold text-white mb-4">
          {{ $t("Ready to Start Your Learning Journey?") }}
        </h2>
        <p class="text-xl text-blue-100 mb-8">
          {{ $t("Join thousands of students already learning on") }} {{ platformName || $t("Aleem Platform") }}
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <router-link to="/courses"
            class="inline-flex items-center justify-center px-6 py-3 text-base font-medium text-blue-600 bg-white rounded-lg hover:bg-gray-100 focus:ring-4 focus:ring-white">
            {{ $t("Browse Courses") }}
            <svg class="ml-2 w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd"></path>
            </svg>
          </router-link>
          <router-link to="/register"
            class="inline-flex items-center justify-center px-6 py-3 text-base font-medium text-white bg-transparent border-2 border-white rounded-lg hover:bg-white hover:text-blue-600 focus:ring-4 focus:ring-white transition-colors">
            {{ $t("Sign Up Now") }}
          </router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import { ref, onMounted, computed } from 'vue';
import { useI18n } from 'vue-i18n';
import api from '@/services/api';
import { getImageUrl } from '@/utils/imageHelper';

export default {
  name: 'AboutUs',
  setup() {
    const { locale } = useI18n();
    const websiteSettings = ref(null);
    const teamMembers = ref([]);

    // Computed properties for localized content
    const localizedAbout = computed(() => {
      if (!websiteSettings.value) return '';
      return locale.value === 'ar' && websiteSettings.value.arAbout
        ? websiteSettings.value.arAbout
        : websiteSettings.value.enAbout || websiteSettings.value.arAbout || '';
    });

    const localizedStory = computed(() => {
      if (!websiteSettings.value) return '';
      return locale.value === 'ar' && websiteSettings.value.arStory
        ? websiteSettings.value.arStory
        : websiteSettings.value.enStory || websiteSettings.value.arStory || '';
    });

    const localizedMission = computed(() => {
      if (!websiteSettings.value) return '';
      return locale.value === 'ar' && websiteSettings.value.arMission
        ? websiteSettings.value.arMission
        : websiteSettings.value.enMission || websiteSettings.value.arMission || '';
    });

    const localizedValues = computed(() => {
      if (!websiteSettings.value) return '';
      return locale.value === 'ar' && websiteSettings.value.arValues
        ? websiteSettings.value.arValues
        : websiteSettings.value.enValues || websiteSettings.value.arValues || '';
    });

    const platformName = computed(() => {
      if (!websiteSettings.value) return '';
      return locale.value === 'ar' ? websiteSettings.value.arName : websiteSettings.value.enName;
    });

    // Get localized field from team member
    const getLocalizedField = (member, field) => {
      const isArabic = locale.value === 'ar';
      const enFieldMap = {
        name: 'enName',
        title: 'enTitle',
        bio: 'enBio'
      };

      if (isArabic && member[field]) {
        return member[field];
      }

      const enField = enFieldMap[field];
      return member[enField] || member[field] || '';
    };

    // Get initials from name
    const getInitials = (name) => {
      if (!name) return '?';
      const parts = name.trim().split(' ');
      if (parts.length >= 2) {
        return (parts[0][0] + parts[1][0]).toUpperCase();
      }
      return name.substring(0, 2).toUpperCase();
    };

    // Fetch website settings
    const fetchWebsiteSettings = async () => {
      try {
        const response = await api.getWebsiteSettings();
        // Backend returns an array, we need the first item
        if (Array.isArray(response.data) && response.data.length > 0) {
          websiteSettings.value = response.data[0];
        } else if (!Array.isArray(response.data)) {
          websiteSettings.value = response.data;
        }
      } catch (error) {
        console.error('Error fetching website settings:', error);
      }
    };

    // Fetch team members
    const fetchTeamMembers = async () => {
      try {
        const response = await api.getTeamMembers();
        teamMembers.value = response.data;
      } catch (error) {
        console.error('Error fetching team members:', error);
      }
    };

    onMounted(() => {
      fetchWebsiteSettings();
      fetchTeamMembers();
    });

    return {
      websiteSettings,
      teamMembers,
      localizedAbout,
      localizedStory,
      localizedMission,
      localizedValues,
      platformName,
      getLocalizedField,
      getInitials,
      getImageUrl
    };
  }
};
</script>
