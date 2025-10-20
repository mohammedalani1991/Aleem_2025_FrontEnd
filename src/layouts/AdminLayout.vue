<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900">
    <!-- Mobile Menu Overlay -->
    <div
      v-if="isSidebarOpen"
      @click="isSidebarOpen = false"
      class="fixed inset-0 z-40 bg-black bg-opacity-50 lg:hidden"
    ></div>

    <!-- Sidebar -->
    <aside
      :class="[
        'fixed top-0 left-0 z-50 h-screen transition-transform',
        isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0',
        'w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700'
      ]"
    >
      <div class="h-full px-3 py-4 overflow-y-auto">
        <!-- Logo/Header -->
        <div class="flex items-center justify-between mb-6 px-3">
          <router-link to="/" class="flex items-center">
            <span class="self-center text-xl font-semibold whitespace-nowrap text-blue-600 dark:text-blue-400">
              {{ $t("Aleem Admin") }}
            </span>
          </router-link>
          <button
            @click="isSidebarOpen = false"
            class="lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
          >
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd"></path>
            </svg>
          </button>
        </div>

        <!-- Navigation Menu -->
        <ul class="space-y-2 font-medium">
          <!-- Dashboard -->
          <li>
            <router-link
              to="/admin/dashboard"
              :class="getNavLinkClass('/admin/dashboard')"
              @click="isSidebarOpen = false"
            >
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z"></path>
              </svg>
              <span>{{ $t("Dashboard") }}</span>
            </router-link>
          </li>

          <!-- Content Management Section -->
          <li>
            <button
              @click="toggleSection('content')"
              class="flex items-center w-full p-2 text-gray-900 rounded-lg dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 group"
            >
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clip-rule="evenodd"></path>
              </svg>
              <span class="flex-1 text-left ms-3 whitespace-nowrap">{{ $t("Content Management") }}</span>
              <svg
                :class="['w-4 h-4 transition-transform', openSections.content ? 'rotate-180' : '']"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd"></path>
              </svg>
            </button>
            <ul v-show="openSections.content" class="py-2 space-y-2">
              <li>
                <router-link
                  to="/admin/courses"
                  :class="getNavLinkClass('/admin/courses', true)"
                  @click="isSidebarOpen = false"
                >
                  {{ $t("Courses") }}
                </router-link>
              </li>
              <li>
                <router-link
                  to="/admin/categories"
                  :class="getNavLinkClass('/admin/categories', true)"
                  @click="isSidebarOpen = false"
                >
                  {{ $t("Categories") }}
                </router-link>
              </li>
              <li>
                <router-link
                  to="/admin/chapters"
                  :class="getNavLinkClass('/admin/chapters', true)"
                  @click="isSidebarOpen = false"
                >
                  {{ $t("Chapters") }}
                </router-link>
              </li>
              <li>
                <router-link
                  to="/admin/contents"
                  :class="getNavLinkClass('/admin/contents', true)"
                  @click="isSidebarOpen = false"
                >
                  {{ $t("Contents") }}
                </router-link>
              </li>
              <li>
                <router-link
                  to="/admin/partners"
                  :class="getNavLinkClass('/admin/partners', true)"
                  @click="isSidebarOpen = false"
                >
                  {{ $t("Partners") }}
                </router-link>
              </li>
              <li>
                <router-link
                  to="/admin/testimonials"
                  :class="getNavLinkClass('/admin/testimonials', true)"
                  @click="isSidebarOpen = false"
                >
                  {{ $t("Testimonials") }}
                </router-link>
              </li>
              <li>
                <router-link
                  to="/admin/statistics"
                  :class="getNavLinkClass('/admin/statistics', true)"
                  @click="isSidebarOpen = false"
                >
                  {{ $t("Platform Statistics") }}
                </router-link>
              </li>
            </ul>
          </li>

          <!-- User Management Section -->
          <li>
            <button
              @click="toggleSection('users')"
              class="flex items-center w-full p-2 text-gray-900 rounded-lg dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 group"
            >
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z"></path>
              </svg>
              <span class="flex-1 text-left ms-3 whitespace-nowrap">{{ $t("User Management") }}</span>
              <svg
                :class="['w-4 h-4 transition-transform', openSections.users ? 'rotate-180' : '']"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd"></path>
              </svg>
            </button>
            <ul v-show="openSections.users" class="py-2 space-y-2">
              <li>
                <router-link
                  to="/admin/users"
                  :class="getNavLinkClass('/admin/users', true)"
                  @click="isSidebarOpen = false"
                >
                  {{ $t("Users") }}
                </router-link>
              </li>
              <li>
                <router-link
                  to="/admin/instructors"
                  :class="getNavLinkClass('/admin/instructors', true)"
                  @click="isSidebarOpen = false"
                >
                  {{ $t("Instructors") }}
                </router-link>
              </li>
              <li>
                <router-link
                  to="/admin/roles"
                  :class="getNavLinkClass('/admin/roles', true)"
                  @click="isSidebarOpen = false"
                >
                  {{ $t("Roles") }}
                </router-link>
              </li>
            </ul>
          </li>

          <!-- Communications Section -->
          <li>
            <router-link
              to="/admin/inquiries"
              :class="getNavLinkClass('/admin/inquiries')"
              @click="isSidebarOpen = false"
            >
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"></path>
                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"></path>
              </svg>
              <span>{{ $t("Contact Inquiries") }}</span>
              <span
                v-if="unreadInquiries > 0"
                class="inline-flex items-center justify-center w-5 h-5 ms-3 text-xs font-semibold text-white bg-red-600 rounded-full"
              >
                {{ unreadInquiries }}
              </span>
            </router-link>
          </li>

          <!-- Divider -->
          <li>
            <hr class="my-4 border-gray-200 dark:border-gray-700" />
          </li>

          <!-- Back to Main Site -->
          <li>
            <router-link
              to="/"
              class="flex items-center p-2 text-gray-900 rounded-lg dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 group"
              @click="isSidebarOpen = false"
            >
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M9.707 14.707a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 1.414L7.414 9H15a1 1 0 110 2H7.414l2.293 2.293a1 1 0 010 1.414z" clip-rule="evenodd"></path>
              </svg>
              <span class="ms-3">{{ $t("Back to Main Site") }}</span>
            </router-link>
          </li>
        </ul>
      </div>
    </aside>

    <!-- Main Content Area -->
    <div class="lg:ml-64">
      <!-- Top Bar (Mobile Menu Button + User Info) -->
      <header class="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div class="px-4 py-3 lg:px-6 flex items-center justify-between">
          <!-- Mobile menu button -->
          <button
            @click="isSidebarOpen = true"
            class="lg:hidden p-2 text-gray-600 rounded-lg hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700"
          >
            <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clip-rule="evenodd"></path>
            </svg>
          </button>

          <!-- User Info -->
          <div class="flex items-center gap-4 ms-auto">
            <span class="text-sm text-gray-700 dark:text-gray-300">
              {{ $t("Welcome") }}, {{ userName }}
            </span>
            <button
              @click="handleLogout"
              class="text-sm text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300"
            >
              {{ $t("Logout") }}
            </button>
          </div>
        </div>
      </header>

      <!-- Page Content -->
      <main class="p-4 lg:p-6">
        <router-view />
      </main>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { getUserId, logout } from '@/services/authService';
import api from '@/services/api';
import { showToast } from '@/services/toastService';

export default {
  name: 'AdminLayout',
  setup() {
    const router = useRouter();
    const route = useRoute();
    const isSidebarOpen = ref(false);
    const openSections = ref({
      content: true,
      users: true
    });
    const unreadInquiries = ref(0);
    const userName = ref('Admin');

    // Toggle sidebar sections
    const toggleSection = (section) => {
      openSections.value[section] = !openSections.value[section];
    };

    // Get nav link classes based on active route
    const getNavLinkClass = (path, isSubmenu = false) => {
      const isActive = route.path === path;
      const baseClasses = isSubmenu
        ? 'flex items-center w-full p-2 text-gray-900 transition duration-75 rounded-lg ps-11 group hover:bg-gray-100 dark:text-white dark:hover:bg-gray-700'
        : 'flex items-center p-2 text-gray-900 rounded-lg dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700 group';

      if (isActive) {
        return baseClasses + ' bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300';
      }
      return baseClasses;
    };

    // Fetch unread inquiries count
    const fetchUnreadInquiries = async () => {
      try {
        const response = await api.getContactInquiries();
        const inquiries = response.data || [];
        // Count inquiries that don't have a resolved status (you may need to adjust based on your backend)
        unreadInquiries.value = inquiries.filter(inq => !inq.isResolved).length;
      } catch (err) {
        console.error('Error fetching inquiries count:', err);
      }
    };

    // Fetch user name
    const fetchUserInfo = async () => {
      try {
        const userId = getUserId();
        if (userId) {
          const response = await api.getUser(userId);
          userName.value = response.data.name || 'Admin';
        }
      } catch (err) {
        console.error('Error fetching user info:', err);
      }
    };

    // Handle logout
    const handleLogout = () => {
      logout();
      showToast.success('Logged out successfully');
      router.push('/login');
    };

    onMounted(() => {
      fetchUnreadInquiries();
      fetchUserInfo();

      // Refresh inquiries count every 5 minutes
      setInterval(fetchUnreadInquiries, 300000);
    });

    return {
      isSidebarOpen,
      openSections,
      unreadInquiries,
      userName,
      toggleSection,
      getNavLinkClass,
      handleLogout
    };
  }
};
</script>

<style scoped>
/* Smooth transitions */
aside {
  transition: transform 0.3s ease-in-out;
}

/* Custom scrollbar for sidebar */
aside::-webkit-scrollbar {
  width: 6px;
}

aside::-webkit-scrollbar-track {
  background: transparent;
}

aside::-webkit-scrollbar-thumb {
  background: #cbd5e0;
  border-radius: 3px;
}

.dark aside::-webkit-scrollbar-thumb {
  background: #4b5563;
}
</style>
