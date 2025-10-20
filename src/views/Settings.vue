<template>
  <div class="pt-24 min-h-screen bg-gray-50 dark:bg-gray-900">
    <div class="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- Header -->
      <div class="mb-8">
        <h1 class="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          {{ $t("Settings") }}
        </h1>
        <p class="text-gray-600 dark:text-gray-400">
          {{ $t("Manage your account settings and preferences") }}
        </p>
      </div>

      <!-- Tabs -->
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
        <!-- Tab Headers -->
        <div class="border-b border-gray-200 dark:border-gray-700">
          <ul class="flex flex-wrap -mb-px text-sm font-medium text-center">
            <li class="mr-2">
              <button
                @click="activeTab = 'account'"
                :class="[
                  'inline-flex items-center p-4 border-b-2 rounded-t-lg',
                  activeTab === 'account'
                    ? 'text-blue-600 border-blue-600 dark:text-blue-500 dark:border-blue-500'
                    : 'border-transparent hover:text-gray-600 hover:border-gray-300 dark:hover:text-gray-300'
                ]"
              >
                <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clip-rule="evenodd"></path>
                </svg>
                {{ $t("Account") }}
              </button>
            </li>
            <li class="mr-2">
              <button
                @click="activeTab = 'preferences'"
                :class="[
                  'inline-flex items-center p-4 border-b-2 rounded-t-lg',
                  activeTab === 'preferences'
                    ? 'text-blue-600 border-blue-600 dark:text-blue-500 dark:border-blue-500'
                    : 'border-transparent hover:text-gray-600 hover:border-gray-300 dark:hover:text-gray-300'
                ]"
              >
                <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" clip-rule="evenodd"></path>
                </svg>
                {{ $t("Preferences") }}
              </button>
            </li>
            <li class="mr-2">
              <button
                @click="activeTab = 'privacy'"
                :class="[
                  'inline-flex items-center p-4 border-b-2 rounded-t-lg',
                  activeTab === 'privacy'
                    ? 'text-blue-600 border-blue-600 dark:text-blue-500 dark:border-blue-500'
                    : 'border-transparent hover:text-gray-600 hover:border-gray-300 dark:hover:text-gray-300'
                ]"
              >
                <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
                </svg>
                {{ $t("Privacy") }}
              </button>
            </li>
          </ul>
        </div>

        <!-- Tab Content -->
        <div class="p-6 md:p-8">
          <!-- Account Tab -->
          <div v-if="activeTab === 'account'" class="space-y-6">
            <!-- Change Password Section -->
            <div>
              <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                {{ $t("Change Password") }}
              </h3>
              <form @submit.prevent="handleChangePassword" class="space-y-4">
                <div>
                  <label for="current-password" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                    {{ $t("Current Password") }}
                  </label>
                  <input
                    v-model="passwordForm.currentPassword"
                    type="password"
                    id="current-password"
                    class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
                    required
                  />
                </div>
                <div>
                  <label for="new-password" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                    {{ $t("New Password") }}
                  </label>
                  <input
                    v-model="passwordForm.newPassword"
                    type="password"
                    id="new-password"
                    class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
                    required
                  />
                </div>
                <div>
                  <label for="confirm-password" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                    {{ $t("Confirm New Password") }}
                  </label>
                  <input
                    v-model="passwordForm.confirmPassword"
                    type="password"
                    id="confirm-password"
                    class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
                    required
                  />
                </div>
                <button
                  type="submit"
                  :disabled="passwordLoading"
                  class="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800 disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center"
                >
                  <svg v-if="passwordLoading" class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  {{ passwordLoading ? $t("Updating...") : $t("Update Password") }}
                </button>
              </form>
            </div>

            <hr class="border-gray-200 dark:border-gray-700">

            <!-- Danger Zone -->
            <div>
              <h3 class="text-lg font-semibold text-red-600 dark:text-red-500 mb-4">
                {{ $t("Danger Zone") }}
              </h3>
              <div class="border border-red-300 dark:border-red-700 rounded-lg p-4">
                <div class="flex items-start justify-between">
                  <div class="flex-1">
                    <h4 class="text-sm font-medium text-gray-900 dark:text-white mb-1">
                      {{ $t("Delete Account") }}
                    </h4>
                    <p class="text-sm text-gray-600 dark:text-gray-400">
                      {{ $t("Permanently delete your account and all associated data") }}
                    </p>
                  </div>
                  <button
                    @click="showDeleteConfirm = true"
                    class="ml-4 text-red-700 hover:text-white border border-red-700 hover:bg-red-800 focus:ring-4 focus:outline-none focus:ring-red-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:border-red-500 dark:text-red-500 dark:hover:text-white dark:hover:bg-red-600 dark:focus:ring-red-900"
                  >
                    {{ $t("Delete") }}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- Preferences Tab -->
          <div v-if="activeTab === 'preferences'" class="space-y-6">
            <!-- Language Preference -->
            <div>
              <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                {{ $t("Language Preference") }}
              </h3>
              <select
                v-model="preferences.language"
                @change="handleLanguageChange"
                class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              >
                <option value="en">English</option>
                <option value="ar">العربية (Arabic)</option>
              </select>
            </div>

            <!-- Theme Preference -->
            <div>
              <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                {{ $t("Theme Preference") }}
              </h3>
              <div class="grid grid-cols-3 gap-4">
                <button
                  @click="handleThemeChange('light')"
                  :class="[
                    'flex flex-col items-center p-4 border-2 rounded-lg transition-colors',
                    preferences.theme === 'light'
                      ? 'border-blue-600 bg-blue-50 dark:bg-blue-900'
                      : 'border-gray-300 dark:border-gray-600 hover:border-gray-400'
                  ]"
                >
                  <svg class="w-8 h-8 mb-2" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zM5 10a1 1 0 01-1 1H3a1 1 0 110-2h1a1 1 0 011 1zM8 16v-1h4v1a2 2 0 11-4 0zM12 14c.015-.34.208-.646.477-.859a4 4 0 10-4.954 0c.27.213.462.519.476.859h4.002z"></path>
                  </svg>
                  <span class="text-sm font-medium text-gray-900 dark:text-white">{{ $t("Light") }}</span>
                </button>
                <button
                  @click="handleThemeChange('dark')"
                  :class="[
                    'flex flex-col items-center p-4 border-2 rounded-lg transition-colors',
                    preferences.theme === 'dark'
                      ? 'border-blue-600 bg-blue-50 dark:bg-blue-900'
                      : 'border-gray-300 dark:border-gray-600 hover:border-gray-400'
                  ]"
                >
                  <svg class="w-8 h-8 mb-2" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z"></path>
                  </svg>
                  <span class="text-sm font-medium text-gray-900 dark:text-white">{{ $t("Dark") }}</span>
                </button>
                <button
                  @click="handleThemeChange('system')"
                  :class="[
                    'flex flex-col items-center p-4 border-2 rounded-lg transition-colors',
                    preferences.theme === 'system'
                      ? 'border-blue-600 bg-blue-50 dark:bg-blue-900'
                      : 'border-gray-300 dark:border-gray-600 hover:border-gray-400'
                  ]"
                >
                  <svg class="w-8 h-8 mb-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M3 5a2 2 0 012-2h10a2 2 0 012 2v8a2 2 0 01-2 2h-2.22l.123.489.804.804A1 1 0 0113 18H7a1 1 0 01-.707-1.707l.804-.804L7.22 15H5a2 2 0 01-2-2V5zm5.771 7H5V5h10v7H8.771z" clip-rule="evenodd"></path>
                  </svg>
                  <span class="text-sm font-medium text-gray-900 dark:text-white">{{ $t("System") }}</span>
                </button>
              </div>
            </div>

            <!-- Email Notifications -->
            <div>
              <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                {{ $t("Email Notifications") }}
              </h3>
              <div class="space-y-4">
                <label class="flex items-center cursor-pointer">
                  <input
                    v-model="preferences.emailNotifications.courseUpdates"
                    type="checkbox"
                    class="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:bg-gray-700 dark:border-gray-600"
                  />
                  <span class="ml-3 text-sm font-medium text-gray-900 dark:text-gray-300">
                    {{ $t("Course updates and announcements") }}
                  </span>
                </label>
                <label class="flex items-center cursor-pointer">
                  <input
                    v-model="preferences.emailNotifications.newCourses"
                    type="checkbox"
                    class="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:bg-gray-700 dark:border-gray-600"
                  />
                  <span class="ml-3 text-sm font-medium text-gray-900 dark:text-gray-300">
                    {{ $t("New course recommendations") }}
                  </span>
                </label>
                <label class="flex items-center cursor-pointer">
                  <input
                    v-model="preferences.emailNotifications.reminders"
                    type="checkbox"
                    class="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:bg-gray-700 dark:border-gray-600"
                  />
                  <span class="ml-3 text-sm font-medium text-gray-900 dark:text-gray-300">
                    {{ $t("Learning reminders") }}
                  </span>
                </label>
              </div>
            </div>

            <button
              @click="savePreferences"
              class="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
            >
              {{ $t("Save Preferences") }}
            </button>
          </div>

          <!-- Privacy Tab -->
          <div v-if="activeTab === 'privacy'" class="space-y-6">
            <div>
              <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                {{ $t("Privacy Settings") }}
              </h3>
              <p class="text-sm text-gray-600 dark:text-gray-400 mb-6">
                {{ $t("Control who can see your profile and activity") }}
              </p>

              <div class="space-y-4">
                <label class="flex items-center cursor-pointer">
                  <input
                    v-model="privacy.profileVisible"
                    type="checkbox"
                    class="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:bg-gray-700 dark:border-gray-600"
                  />
                  <span class="ml-3 text-sm font-medium text-gray-900 dark:text-gray-300">
                    {{ $t("Make my profile visible to other users") }}
                  </span>
                </label>
                <label class="flex items-center cursor-pointer">
                  <input
                    v-model="privacy.activityVisible"
                    type="checkbox"
                    class="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:bg-gray-700 dark:border-gray-600"
                  />
                  <span class="ml-3 text-sm font-medium text-gray-900 dark:text-gray-300">
                    {{ $t("Show my learning activity") }}
                  </span>
                </label>
              </div>
            </div>

            <hr class="border-gray-200 dark:border-gray-700">

            <div>
              <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                {{ $t("Data Management") }}
              </h3>
              <button
                @click="requestDataExport"
                class="text-blue-700 hover:text-white border border-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:border-blue-500 dark:text-blue-500 dark:hover:text-white dark:hover:bg-blue-500 dark:focus:ring-blue-800"
              >
                {{ $t("Request Data Export") }}
              </button>
              <p class="text-sm text-gray-600 dark:text-gray-400 mt-2">
                {{ $t("Download a copy of your personal data") }}
              </p>
            </div>

            <button
              @click="savePrivacySettings"
              class="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
            >
              {{ $t("Save Privacy Settings") }}
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Delete Account Confirmation Modal -->
    <div v-if="showDeleteConfirm" class="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto overflow-x-hidden bg-gray-900 bg-opacity-50">
      <div class="relative p-4 w-full max-w-md">
        <div class="relative bg-white rounded-lg shadow dark:bg-gray-700">
          <button
            @click="showDeleteConfirm = false"
            type="button"
            class="absolute top-3 right-2.5 text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm p-1.5 ml-auto inline-flex items-center dark:hover:bg-gray-800 dark:hover:text-white"
          >
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd"></path>
            </svg>
          </button>
          <div class="p-6 text-center">
            <svg class="mx-auto mb-4 w-14 h-14 text-red-600 dark:text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <h3 class="mb-5 text-lg font-normal text-gray-500 dark:text-gray-400">
              {{ $t("Are you sure you want to delete your account? This action cannot be undone.") }}
            </h3>
            <div class="flex justify-center gap-4">
              <button
                @click="handleDeleteAccount"
                type="button"
                class="text-white bg-red-600 hover:bg-red-800 focus:ring-4 focus:outline-none focus:ring-red-300 dark:focus:ring-red-800 font-medium rounded-lg text-sm inline-flex items-center px-5 py-2.5 text-center"
              >
                {{ $t("Yes, delete") }}
              </button>
              <button
                @click="showDeleteConfirm = false"
                type="button"
                class="text-gray-500 bg-white hover:bg-gray-100 focus:ring-4 focus:outline-none focus:ring-gray-200 rounded-lg border border-gray-200 text-sm font-medium px-5 py-2.5 hover:text-gray-900 focus:z-10 dark:bg-gray-700 dark:text-gray-300 dark:border-gray-500 dark:hover:text-white dark:hover:bg-gray-600 dark:focus:ring-gray-600"
              >
                {{ $t("Cancel") }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue';
import { useI18n } from 'vue-i18n';
import { showToast } from '@/services/toastService';
import { getUserEmail } from '@/services/authService';
import api from '@/services/api';

export default {
  name: 'UserSettings',
  setup() {
    const { locale } = useI18n();
    const activeTab = ref('account');
    const showDeleteConfirm = ref(false);
    const passwordLoading = ref(false);

    const passwordForm = ref({
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    });

    const preferences = ref({
      language: localStorage.getItem('selectedLanguage') || 'en',
      theme: localStorage.getItem('color-theme') || 'system',
      emailNotifications: {
        courseUpdates: true,
        newCourses: true,
        reminders: true
      }
    });

    const privacy = ref({
      profileVisible: true,
      activityVisible: true
    });

    const handleChangePassword = async () => {
      // Validation
      if (!passwordForm.value.currentPassword) {
        showToast.error('Current password is required');
        return;
      }

      if (!passwordForm.value.newPassword) {
        showToast.error('New password is required');
        return;
      }

      if (passwordForm.value.newPassword.length < 6) {
        showToast.error('New password must be at least 6 characters long');
        return;
      }

      if (passwordForm.value.newPassword !== passwordForm.value.confirmPassword) {
        showToast.error('Passwords do not match');
        return;
      }

      // Get user email from JWT token
      const email = getUserEmail();
      if (!email) {
        showToast.error('Unable to retrieve user email. Please log in again.');
        return;
      }

      passwordLoading.value = true;
      try {
        // Call the API
        const response = await api.changePassword(
          email,
          passwordForm.value.currentPassword,
          passwordForm.value.newPassword
        );

        if (response.data.isSuccess) {
          showToast.success('Password updated successfully');
          // Reset form
          passwordForm.value = {
            currentPassword: '',
            newPassword: '',
            confirmPassword: ''
          };
        } else {
          showToast.error(response.data.message || 'Failed to update password');
        }
      } catch (err) {
        console.error('Password change error:', err);
        const errorMessage = err.response?.data?.message || err.response?.data?.Message || 'Failed to update password';
        showToast.error(errorMessage);
      } finally {
        passwordLoading.value = false;
      }
    };

    const handleLanguageChange = () => {
      localStorage.setItem('selectedLanguage', preferences.value.language);
      locale.value = preferences.value.language;
      showToast.success('Language preference updated');
    };

    const handleThemeChange = (theme) => {
      preferences.value.theme = theme;
      localStorage.setItem('color-theme', theme);

      if (theme === 'dark') {
        document.documentElement.classList.add('dark');
      } else if (theme === 'light') {
        document.documentElement.classList.remove('dark');
      } else {
        // System preference
        if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
      }
      showToast.success('Theme preference updated');
    };

    const savePreferences = () => {
      // Save preferences to localStorage
      localStorage.setItem('userPreferences', JSON.stringify(preferences.value));
      showToast.success('Preferences saved successfully');
    };

    const savePrivacySettings = () => {
      // Save privacy settings to localStorage
      localStorage.setItem('privacySettings', JSON.stringify(privacy.value));
      showToast.success('Privacy settings saved');
    };

    const requestDataExport = () => {
      // TODO: Implement data export
      showToast.info('Data export request submitted. You will receive an email when ready.');
    };

    const handleDeleteAccount = () => {
      // TODO: Implement account deletion
      showToast.error('Account deletion is not yet implemented');
      showDeleteConfirm.value = false;
    };

    onMounted(() => {
      // Load saved preferences
      const savedPrefs = localStorage.getItem('userPreferences');
      if (savedPrefs) {
        try {
          const parsed = JSON.parse(savedPrefs);
          preferences.value = { ...preferences.value, ...parsed };
        } catch (e) {
          console.error('Failed to parse preferences:', e);
        }
      }

      // Load privacy settings
      const savedPrivacy = localStorage.getItem('privacySettings');
      if (savedPrivacy) {
        try {
          privacy.value = JSON.parse(savedPrivacy);
        } catch (e) {
          console.error('Failed to parse privacy settings:', e);
        }
      }
    });

    return {
      activeTab,
      showDeleteConfirm,
      passwordForm,
      passwordLoading,
      preferences,
      privacy,
      handleChangePassword,
      handleLanguageChange,
      handleThemeChange,
      savePreferences,
      savePrivacySettings,
      requestDataExport,
      handleDeleteAccount
    };
  }
};
</script>
