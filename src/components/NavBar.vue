<template>
  <nav class="bg-white dark:bg-gray-900 fixed w-full z-20 top-0 start-0 border-b border-gray-200 dark:border-gray-600">
    <div class="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
      <!-- Logo and Title -->
      <router-link to="/" class="flex items-center space-x-3 rtl:space-x-reverse">
        <img :src="logoUrl" class="h-8" :alt="platformName + ' Logo'" />
      </router-link>

      <!-- Right Side: Utility Area -->
      <div class="flex md:order-2 items-center space-x-2 rtl:space-x-reverse">
        <!-- Language Switcher -->
        <LanguageSwitcher />

        <!-- Dark Mode Toggle -->
        <button
          @click="toggleDarkMode"
          type="button"
          class="text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none focus:ring-4 focus:ring-gray-200 dark:focus:ring-gray-700 rounded-lg text-sm p-2.5"
          aria-label="Toggle dark mode"
        >
          <!-- Moon icon (show when light mode is active) -->
          <svg v-if="!isDark" class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z"></path>
          </svg>
          <!-- Sun icon (show when dark mode is active) -->
          <svg v-else class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path
              d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zM5.05 14.95a1 1 0 101.414 1.414l.707-.707a1 1 0 00-1.414-1.414l-.707.707z"
              fill-rule="evenodd"
              clip-rule="evenodd"
            ></path>
          </svg>
        </button>

        <!-- Authentication Buttons (When NOT logged in) -->
        <template v-if="!userLoggedIn">
          <router-link to="/Login"
            class="hidden md:block text-gray-900 dark:text-white hover:text-blue-700 dark:hover:text-blue-500 font-medium rounded-lg text-sm px-4 py-2 text-center transition-colors">
            {{ $t("Login") }}
          </router-link>
          <router-link to="/register"
            class="hidden md:block text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-4 py-2 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
            {{ $t("Sign Up") }}
          </router-link>
        </template>

        <!-- User Menu Dropdown (When logged in) -->
        <div v-else class="relative hidden md:block">
          <button
            @click="toggleUserMenu"
            type="button"
            class="flex items-center text-sm bg-gray-100 rounded-full focus:ring-4 focus:ring-gray-300 dark:focus:ring-gray-600 dark:bg-gray-700"
            aria-expanded="false"
            data-dropdown-toggle="user-dropdown"
          >
            <span class="sr-only">Open user menu</span>
            <div class="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold">
              {{ userInitials }}
            </div>
          </button>
          <!-- Dropdown menu -->
          <div
            v-show="isUserMenuOpen"
            class="absolute right-0 rtl:right-auto rtl:left-0 z-50 mt-2 w-48 bg-white divide-y divide-gray-100 rounded-lg shadow dark:bg-gray-700 dark:divide-gray-600"
            id="user-dropdown"
          >
            <div class="px-4 py-3">
              <span class="block text-sm text-gray-900 dark:text-white">{{ userName }}</span>
              <span class="block text-sm text-gray-500 truncate dark:text-gray-400">{{ userEmail }}</span>
            </div>
            <ul class="py-2" aria-labelledby="user-menu-button">
              <li>
                <router-link to="/my-learning"
                  class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 dark:text-gray-200 dark:hover:text-white">
                  {{ $t("My Learning") }}
                </router-link>
              </li>
              <li>
                <router-link to="/profile"
                  class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 dark:text-gray-200 dark:hover:text-white">
                  {{ $t("Profile") }}
                </router-link>
              </li>
              <li v-if="isAdmin">
                <router-link to="/admin/dashboard"
                  class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 dark:text-gray-200 dark:hover:text-white">
                  {{ $t("Admin Dashboard") }}
                </router-link>
              </li>
              <li>
                <router-link to="/settings"
                  class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 dark:text-gray-200 dark:hover:text-white">
                  {{ $t("Settings") }}
                </router-link>
              </li>
            </ul>
            <div class="py-2">
              <a @click.prevent="handleLogout" href="#"
                class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 dark:text-gray-200 dark:hover:text-white cursor-pointer">
                {{ $t("Logout") }}
              </a>
            </div>
          </div>
        </div>

        <!-- Mobile Menu Button -->
        <button @click="toggleMobileMenu" type="button"
          class="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600"
          aria-controls="navbar-sticky"
          :aria-expanded="isMobileMenuOpen">
          <span class="sr-only">Open main menu</span>
          <svg class="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 17 14">
            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M1 1h15M1 7h15M1 13h15" />
          </svg>
        </button>
      </div>

      <!-- Center: Navigation Links -->
      <div
        :class="{'hidden': !isMobileMenuOpen}"
        class="items-center justify-between w-full md:flex md:w-auto md:order-1"
        id="navbar-sticky">
        <ul
          class="flex flex-col p-4 md:p-0 mt-4 font-medium border border-gray-100 rounded-lg bg-gray-50 md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0 md:bg-white dark:bg-gray-800 md:dark:bg-gray-900 dark:border-gray-700">
          <li>
            <router-link to="/"
              class="block py-2 px-3 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:hover:text-blue-700 md:p-0 md:dark:hover:text-blue-500 dark:text-white dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent dark:border-gray-700"
              :class="{'text-blue-700 md:text-blue-700 dark:text-blue-500': $route.path === '/'}">
              {{ $t("Home") }}
            </router-link>
          </li>
          <li>
            <router-link to="/Courses"
              class="block py-2 px-3 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:hover:text-blue-700 md:p-0 md:dark:hover:text-blue-500 dark:text-white dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent dark:border-gray-700"
              :class="{'text-blue-700 md:text-blue-700 dark:text-blue-500': $route.path === '/Courses'}">
              {{ $t("Courses") }}
            </router-link>
          </li>
          <!-- <li>
            <router-link to="/categories"
              class="block py-2 px-3 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:hover:text-blue-700 md:p-0 md:dark:hover:text-blue-500 dark:text-white dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent dark:border-gray-700"
              :class="{'text-blue-700 md:text-blue-700 dark:text-blue-500': $route.path === '/categories'}">
              {{ $t("Categories") }}
            </router-link>
          </li> -->
          <li>
            <router-link to="/about"
              class="block py-2 px-3 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:hover:text-blue-700 md:p-0 md:dark:hover:text-blue-500 dark:text-white dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent dark:border-gray-700"
              :class="{'text-blue-700 md:text-blue-700 dark:text-blue-500': $route.path === '/about'}">
              {{ $t("About") }}
            </router-link>
          </li>
          <li>
            <router-link to="/contact"
              class="block py-2 px-3 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:hover:text-blue-700 md:p-0 md:dark:hover:text-blue-500 dark:text-white dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent dark:border-gray-700"
              :class="{'text-blue-700 md:text-blue-700 dark:text-blue-500': $route.path === '/contact'}">
              {{ $t("Contact") }}
            </router-link>
          </li>
          <li v-if="isAdmin && userLoggedIn">
            <router-link to="/admin/dashboard"
              class="block py-2 px-3 text-white bg-blue-600 rounded md:bg-transparent md:text-blue-600 hover:bg-blue-700 md:hover:bg-transparent md:hover:text-blue-700 md:p-0 md:dark:text-blue-500 md:dark:hover:text-blue-400 dark:bg-blue-600 dark:hover:bg-blue-700 md:dark:bg-transparent md:dark:hover:bg-transparent font-semibold"
              :class="{'!text-blue-700 md:!text-blue-700 dark:!text-blue-400': $route.path.startsWith('/admin')}">
              {{ $t("Admin Dashboard") }}
            </router-link>
          </li>

          <!-- Mobile-only authentication links -->
          <template v-if="!userLoggedIn">
            <li class="md:hidden">
              <router-link to="/Login"
                class="block py-2 px-3 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:hover:text-blue-700 md:p-0 md:dark:hover:text-blue-500 dark:text-white dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent dark:border-gray-700">
                {{ $t("Login") }}
              </router-link>
            </li>
            <li class="md:hidden">
              <router-link to="/register"
                class="block py-2 px-3 text-white bg-blue-700 rounded hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-700">
                {{ $t("Sign Up") }}
              </router-link>
            </li>
          </template>

          <!-- Mobile-only user menu -->
          <template v-else>
            <li class="md:hidden border-t border-gray-200 dark:border-gray-700 mt-2 pt-2">
              <div class="px-3 py-2 text-sm text-gray-900 dark:text-white font-semibold">
                {{ userName }}
              </div>
            </li>
            <li class="md:hidden">
              <router-link to="/my-learning"
                class="block py-2 px-3 text-gray-900 rounded hover:bg-gray-100 dark:text-white dark:hover:bg-gray-700">
                {{ $t("My Learning") }}
              </router-link>
            </li>
            <li class="md:hidden">
              <router-link to="/profile"
                class="block py-2 px-3 text-gray-900 rounded hover:bg-gray-100 dark:text-white dark:hover:bg-gray-700">
                {{ $t("Profile") }}
              </router-link>
            </li>
            <li v-if="isAdmin" class="md:hidden">
              <router-link to="/admin/dashboard"
                class="block py-2 px-3 text-gray-900 rounded hover:bg-gray-100 dark:text-white dark:hover:bg-gray-700">
                {{ $t("Admin Dashboard") }}
              </router-link>
            </li>
            <li class="md:hidden">
              <router-link to="/settings"
                class="block py-2 px-3 text-gray-900 rounded hover:bg-gray-100 dark:text-white dark:hover:bg-gray-700">
                {{ $t("Settings") }}
              </router-link>
            </li>
            <li class="md:hidden">
              <a @click.prevent="handleLogout" href="#"
                class="block py-2 px-3 text-red-600 rounded hover:bg-gray-100 dark:text-red-500 dark:hover:bg-gray-700 cursor-pointer">
                {{ $t("Logout") }}
              </a>
            </li>
          </template>
        </ul>
      </div>
    </div>
  </nav>
</template>

<script>
import { ref, onMounted, onUnmounted, computed } from 'vue';
import { isLoggedIn, logout, hasRole } from '@/services/authService';
import { useRouter } from 'vue-router';
import { useDarkMode } from '@/composables/useDarkMode';
import LanguageSwitcher from './LanguageSwitcher.vue';
import { jwtDecode } from 'jwt-decode';
import api from '@/services/api';
import { getImageUrl } from '@/utils/imageHelper';
import { useI18n } from 'vue-i18n';

export default {
  name: 'NavBar',
  components: {
    LanguageSwitcher,
  },
  setup() {
    const router = useRouter();
    const { isDark, toggleDarkMode } = useDarkMode();
    const { locale } = useI18n();
    const userLoggedIn = ref(isLoggedIn());
    const isUserMenuOpen = ref(false);
    const isMobileMenuOpen = ref(false);

    // User data
    const userName = ref('');
    const userEmail = ref('');
    const userInitials = ref('U');
    const isAdmin = ref(false);

    // Website settings
    const websiteSettings = ref(null);

    // Computed property for logo
    const logoUrl = computed(() => {
      if (!websiteSettings.value?.smallLogo) return require('@/assets/logo.png');
      return getImageUrl(websiteSettings.value.smallLogo);
    });

    // Computed property for platform name
    const platformName = computed(() => {
      if (!websiteSettings.value) return 'Aleem Platform';
      return locale.value === 'ar' ? websiteSettings.value.arName : websiteSettings.value.enName;
    });

    // Update login state and user data
    const updateLoginState = () => {
      console.log('🔄 NavBar: updateLoginState called');
      userLoggedIn.value = isLoggedIn();
      console.log('👤 NavBar: User logged in?', userLoggedIn.value);

      if (userLoggedIn.value) {
        const token = localStorage.getItem('token');
        if (token) {
          try {
            const decoded = jwtDecode(token);
            console.log('🔐 NavBar: Decoded token:', decoded);

            // Extract user name
            const name = decoded.name ||
                        decoded['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name'] ||
                        decoded.unique_name ||
                        decoded.sub ||
                        'User';
            userName.value = name;

            // Extract email
            const email = decoded.email ||
                         decoded['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress'] ||
                         'user@example.com';
            userEmail.value = email;

            // Generate initials (first letter of first two words)
            const nameParts = name.split(' ');
            if (nameParts.length >= 2) {
              userInitials.value = (nameParts[0][0] + nameParts[1][0]).toUpperCase();
            } else if (nameParts.length === 1 && nameParts[0].length > 0) {
              userInitials.value = nameParts[0][0].toUpperCase();
            }

            // Check if user is admin - try multiple role name variations
            const adminCheck = hasRole('Admins') || hasRole('Admin') || hasRole('admin') || hasRole('admins') || hasRole('Administrator');
            isAdmin.value = adminCheck;

            console.log('👑 NavBar: Is Admin?', isAdmin.value);
            console.log('📋 NavBar: hasRole function calls completed');
          } catch (error) {
            console.error('❌ NavBar: Error decoding token:', error);
          }
        }
      } else {
        // Reset admin state when logged out
        isAdmin.value = false;
        console.log('🚪 NavBar: User logged out, isAdmin set to false');
      }
    };

    // Toggle user menu dropdown
    const toggleUserMenu = () => {
      isUserMenuOpen.value = !isUserMenuOpen.value;
    };

    // Toggle mobile menu
    const toggleMobileMenu = () => {
      isMobileMenuOpen.value = !isMobileMenuOpen.value;
    };

    // Close user menu when clicking outside
    const handleClickOutside = (event) => {
      const userDropdown = document.getElementById('user-dropdown');
      const userButton = event.target.closest('[data-dropdown-toggle="user-dropdown"]');

      if (isUserMenuOpen.value && userDropdown && !userDropdown.contains(event.target) && !userButton) {
        isUserMenuOpen.value = false;
      }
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
      updateLoginState();
      fetchWebsiteSettings();

      // Listen for storage events (login/logout in other tabs)
      window.addEventListener('storage', updateLoginState);
      // Listen for custom login event
      window.addEventListener('login', updateLoginState);
      window.addEventListener('logout', updateLoginState);
      // Listen for clicks to close dropdown
      document.addEventListener('click', handleClickOutside);
    });

    onUnmounted(() => {
      window.removeEventListener('storage', updateLoginState);
      window.removeEventListener('login', updateLoginState);
      window.removeEventListener('logout', updateLoginState);
      document.removeEventListener('click', handleClickOutside);
    });

    const handleLogout = () => {
      logout(); // Clear authentication token
      userLoggedIn.value = false; // Update reactive state
      isUserMenuOpen.value = false; // Close dropdown
      isMobileMenuOpen.value = false; // Close mobile menu
      window.dispatchEvent(new Event('logout')); // Notify other components
      router.push('/login'); // Redirect to login page
    };

    return {
      userLoggedIn,
      handleLogout,
      isDark,
      toggleDarkMode,
      isUserMenuOpen,
      toggleUserMenu,
      isMobileMenuOpen,
      toggleMobileMenu,
      userName,
      userEmail,
      userInitials,
      isAdmin,
      logoUrl,
      platformName,
    };
  },
};
</script>

<style scoped>
/* You can add custom styles here */
</style>
