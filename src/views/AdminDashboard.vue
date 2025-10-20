<template>
  <div class="space-y-6">
    <!-- Welcome Header -->
    <div class="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg shadow-lg p-6 text-white">
      <h1 class="text-3xl font-bold mb-2">{{ $t("Welcome to Admin Dashboard") }}</h1>
      <p class="text-blue-100">{{ $t("Manage your e-learning platform efficiently") }}</p>
    </div>

    <!-- Statistics Cards -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      <!-- Total Courses Card -->
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border-l-4 border-blue-500">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm font-medium text-gray-600 dark:text-gray-400">{{ $t("Total Courses") }}</p>
            <p class="text-3xl font-bold text-gray-900 dark:text-white mt-2">
              {{ loading ? '...' : statistics.totalCourses }}
            </p>
          </div>
          <div class="p-3 bg-blue-100 dark:bg-blue-900 rounded-full">
            <svg class="w-8 h-8 text-blue-600 dark:text-blue-300" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z"></path>
            </svg>
          </div>
        </div>
      </div>

      <!-- Total Categories Card -->
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border-l-4 border-green-500">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm font-medium text-gray-600 dark:text-gray-400">{{ $t("Total Categories") }}</p>
            <p class="text-3xl font-bold text-gray-900 dark:text-white mt-2">
              {{ loading ? '...' : statistics.totalCategories }}
            </p>
          </div>
          <div class="p-3 bg-green-100 dark:bg-green-900 rounded-full">
            <svg class="w-8 h-8 text-green-600 dark:text-green-300" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clip-rule="evenodd"></path>
            </svg>
          </div>
        </div>
      </div>

      <!-- Total Instructors Card -->
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border-l-4 border-purple-500">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm font-medium text-gray-600 dark:text-gray-400">{{ $t("Total Instructors") }}</p>
            <p class="text-3xl font-bold text-gray-900 dark:text-white mt-2">
              {{ loading ? '...' : statistics.totalInstructors }}
            </p>
          </div>
          <div class="p-3 bg-purple-100 dark:bg-purple-900 rounded-full">
            <svg class="w-8 h-8 text-purple-600 dark:text-purple-300" fill="currentColor" viewBox="0 0 20 20">
              <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z"></path>
            </svg>
          </div>
        </div>
      </div>

      <!-- Contact Inquiries Card -->
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border-l-4 border-red-500">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm font-medium text-gray-600 dark:text-gray-400">{{ $t("Contact Inquiries") }}</p>
            <p class="text-3xl font-bold text-gray-900 dark:text-white mt-2">
              {{ loading ? '...' : statistics.totalInquiries }}
            </p>
            <p class="text-xs text-red-600 dark:text-red-400 mt-1">
              {{ statistics.unreadInquiries }} {{ $t("unread") }}
            </p>
          </div>
          <div class="p-3 bg-red-100 dark:bg-red-900 rounded-full">
            <svg class="w-8 h-8 text-red-600 dark:text-red-300" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"></path>
              <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"></path>
            </svg>
          </div>
        </div>
      </div>

      <!-- Total Registrations Card -->
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border-l-4 border-yellow-500">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm font-medium text-gray-600 dark:text-gray-400">{{ $t("Total Registrations") }}</p>
            <p class="text-3xl font-bold text-gray-900 dark:text-white mt-2">
              {{ loading ? '...' : statistics.totalRegistrations }}
            </p>
          </div>
          <div class="p-3 bg-yellow-100 dark:bg-yellow-900 rounded-full">
            <svg class="w-8 h-8 text-yellow-600 dark:text-yellow-300" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z"></path>
              <path fill-rule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clip-rule="evenodd"></path>
            </svg>
          </div>
        </div>
      </div>

      <!-- Total Chapters Card -->
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border-l-4 border-indigo-500">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm font-medium text-gray-600 dark:text-gray-400">{{ $t("Total Chapters") }}</p>
            <p class="text-3xl font-bold text-gray-900 dark:text-white mt-2">
              {{ loading ? '...' : statistics.totalChapters }}
            </p>
          </div>
          <div class="p-3 bg-indigo-100 dark:bg-indigo-900 rounded-full">
            <svg class="w-8 h-8 text-indigo-600 dark:text-indigo-300" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M2 5a2 2 0 012-2h8a2 2 0 012 2v10a2 2 0 002 2H4a2 2 0 01-2-2V5zm3 1h6v4H5V6zm6 6H5v2h6v-2z" clip-rule="evenodd"></path>
              <path d="M15 7h1a2 2 0 012 2v5.5a1.5 1.5 0 01-3 0V7z"></path>
            </svg>
          </div>
        </div>
      </div>

      <!-- Total Contents Card -->
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border-l-4 border-pink-500">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm font-medium text-gray-600 dark:text-gray-400">{{ $t("Total Contents") }}</p>
            <p class="text-3xl font-bold text-gray-900 dark:text-white mt-2">
              {{ loading ? '...' : statistics.totalContents }}
            </p>
          </div>
          <div class="p-3 bg-pink-100 dark:bg-pink-900 rounded-full">
            <svg class="w-8 h-8 text-pink-600 dark:text-pink-300" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clip-rule="evenodd"></path>
            </svg>
          </div>
        </div>
      </div>

      <!-- Total Users Card -->
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border-l-4 border-teal-500">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm font-medium text-gray-600 dark:text-gray-400">{{ $t("Total Users") }}</p>
            <p class="text-3xl font-bold text-gray-900 dark:text-white mt-2">
              {{ loading ? '...' : statistics.totalUsers }}
            </p>
          </div>
          <div class="p-3 bg-teal-100 dark:bg-teal-900 rounded-full">
            <svg class="w-8 h-8 text-teal-600 dark:text-teal-300" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z"></path>
            </svg>
          </div>
        </div>
      </div>
    </div>

    <!-- Quick Actions -->
    <div class="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
      <h2 class="text-xl font-bold text-gray-900 dark:text-white mb-4">{{ $t("Quick Actions") }}</h2>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        <router-link
          to="/admin/courses"
          class="flex items-center gap-3 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors"
        >
          <svg class="w-6 h-6 text-blue-600 dark:text-blue-400" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10 3.5a1.5 1.5 0 013 0V4a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-.5a1.5 1.5 0 000 3h.5a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-.5a1.5 1.5 0 00-3 0v.5a1 1 0 01-1 1H6a1 1 0 01-1-1v-3a1 1 0 00-1-1h-.5a1.5 1.5 0 010-3H4a1 1 0 001-1V6a1 1 0 011-1h3a1 1 0 001-1v-.5z"></path>
          </svg>
          <span class="font-medium text-gray-900 dark:text-white">{{ $t("Manage Courses") }}</span>
        </router-link>

        <router-link
          to="/admin/categories"
          class="flex items-center gap-3 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors"
        >
          <svg class="w-6 h-6 text-green-600 dark:text-green-400" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M2 6a2 2 0 012-2h4l2 2h4a2 2 0 012 2v1H8a3 3 0 00-3 3v1.5a1.5 1.5 0 01-3 0V6z" clip-rule="evenodd"></path>
            <path d="M6 12a2 2 0 012-2h8a2 2 0 012 2v2a2 2 0 01-2 2H2h2a2 2 0 002-2v-2z"></path>
          </svg>
          <span class="font-medium text-gray-900 dark:text-white">{{ $t("Manage Categories") }}</span>
        </router-link>

        <router-link
          to="/admin/instructors"
          class="flex items-center gap-3 p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-colors"
        >
          <svg class="w-6 h-6 text-purple-600 dark:text-purple-400" fill="currentColor" viewBox="0 0 20 20">
            <path d="M8 9a3 3 0 100-6 3 3 0 000 6zM8 11a6 6 0 016 6H2a6 6 0 016-6zM16 7a1 1 0 10-2 0v1h-1a1 1 0 100 2h1v1a1 1 0 102 0v-1h1a1 1 0 100-2h-1V7z"></path>
          </svg>
          <span class="font-medium text-gray-900 dark:text-white">{{ $t("Add Instructor") }}</span>
        </router-link>

        <router-link
          to="/admin/inquiries"
          class="flex items-center gap-3 p-4 bg-red-50 dark:bg-red-900/20 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors"
        >
          <svg class="w-6 h-6 text-red-600 dark:text-red-400" fill="currentColor" viewBox="0 0 20 20">
            <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"></path>
            <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"></path>
          </svg>
          <span class="font-medium text-gray-900 dark:text-white">{{ $t("View Inquiries") }}</span>
        </router-link>

        <router-link
          to="/admin/team-members"
          class="flex items-center gap-3 p-4 bg-cyan-50 dark:bg-cyan-900/20 rounded-lg hover:bg-cyan-100 dark:hover:bg-cyan-900/30 transition-colors"
        >
          <svg class="w-6 h-6 text-cyan-600 dark:text-cyan-400" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z"></path>
          </svg>
          <span class="font-medium text-gray-900 dark:text-white">{{ $t("Team Members") }}</span>
        </router-link>

        <router-link
          to="/admin/gallery"
          class="flex items-center gap-3 p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg hover:bg-orange-100 dark:hover:bg-orange-900/30 transition-colors"
        >
          <svg class="w-6 h-6 text-orange-600 dark:text-orange-400" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clip-rule="evenodd"></path>
          </svg>
          <span class="font-medium text-gray-900 dark:text-white">{{ $t("Media Gallery") }}</span>
        </router-link>

        <router-link
          to="/admin/website-settings"
          class="flex items-center gap-3 p-4 bg-slate-50 dark:bg-slate-900/20 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-900/30 transition-colors"
        >
          <svg class="w-6 h-6 text-slate-600 dark:text-slate-400" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" clip-rule="evenodd"></path>
          </svg>
          <span class="font-medium text-gray-900 dark:text-white">{{ $t("Website Settings") }}</span>
        </router-link>
      </div>
    </div>

    <!-- Recent Activity -->
    <div class="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
      <h2 class="text-xl font-bold text-gray-900 dark:text-white mb-4">{{ $t("Recent Activity") }}</h2>
      <div v-if="loadingActivity" class="text-center py-8">
        <svg class="animate-spin h-8 w-8 mx-auto text-blue-600" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <p class="text-gray-600 dark:text-gray-400 mt-2">{{ $t("Loading...") }}</p>
      </div>
      <div v-else-if="recentActivity.length === 0" class="text-center py-8 text-gray-500 dark:text-gray-400">
        {{ $t("No recent activity") }}
      </div>
      <div v-else class="space-y-4">
        <div
          v-for="(activity, index) in recentActivity"
          :key="index"
          class="flex items-start gap-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg"
        >
          <div class="flex-shrink-0 w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center">
            <svg class="w-5 h-5 text-blue-600 dark:text-blue-300" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clip-rule="evenodd"></path>
            </svg>
          </div>
          <div class="flex-1">
            <p class="text-sm text-gray-900 dark:text-white font-medium">{{ activity.title }}</p>
            <p class="text-xs text-gray-500 dark:text-gray-400 mt-1">{{ activity.description }}</p>
            <p class="text-xs text-gray-400 dark:text-gray-500 mt-1">{{ activity.time }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue';
import api from '@/services/api';

export default {
  name: 'AdminDashboard',
  setup() {
    const loading = ref(true);
    const loadingActivity = ref(true);
    const statistics = ref({
      totalCourses: 0,
      totalCategories: 0,
      totalInstructors: 0,
      totalInquiries: 0,
      unreadInquiries: 0,
      totalRegistrations: 0,
      totalChapters: 0,
      totalContents: 0,
      totalUsers: 0
    });
    const recentActivity = ref([]);

    const fetchStatistics = async () => {
      loading.value = true;
      try {
        // Fetch all data in parallel with fallbacks for optional endpoints
        const [
          coursesRes,
          categoriesRes,
          instructorsRes,
          inquiriesRes,
          registrationsRes,
          chaptersRes,
          contentsRes,
          usersRes
        ] = await Promise.all([
          api.getCourses().catch(() => ({ data: [] })),
          api.getCategories().catch(() => ({ data: [] })),
          api.getInstructors().catch(() => ({ data: [] })),
          api.getContactInquiries().catch(() => ({ data: [] })),
          api.getCourseRegistrations().catch(() => ({ data: [] })),
          api.getChapters().catch(() => ({ data: [] })),
          api.getContents().catch(() => ({ data: [] })),
          api.getUsers().catch(() => ({ data: [] }))
        ]);

        statistics.value.totalCourses = coursesRes.data?.length || 0;
        statistics.value.totalCategories = categoriesRes.data?.length || 0;
        statistics.value.totalInstructors = instructorsRes.data?.length || 0;

        const inquiries = inquiriesRes.data || [];
        statistics.value.totalInquiries = inquiries.length;
        statistics.value.unreadInquiries = inquiries.filter(inq => !inq.isResolved && !inq.isRead).length;

        statistics.value.totalRegistrations = registrationsRes.data?.length || 0;
        statistics.value.totalChapters = chaptersRes.data?.length || 0;
        statistics.value.totalContents = contentsRes.data?.length || 0;
        statistics.value.totalUsers = usersRes.data?.length || 0;

      } catch (err) {
        console.error('Error fetching statistics:', err);
        // Don't show error toast for optional statistics
      } finally {
        loading.value = false;
      }
    };

    const fetchRecentActivity = async () => {
      loadingActivity.value = true;
      try {
        // Fetch recent inquiries as activity
        const response = await api.getContactInquiries();
        const inquiries = response.data || [];

        // Take the 5 most recent inquiries
        recentActivity.value = inquiries
          .slice(0, 5)
          .map(inq => ({
            title: `New inquiry from ${inq.name}`,
            description: inq.subject || 'General inquiry',
            time: new Date(inq.createdAt).toLocaleString()
          }));

      } catch (err) {
        console.error('Error fetching recent activity:', err);
      } finally {
        loadingActivity.value = false;
      }
    };

    onMounted(() => {
      fetchStatistics();
      fetchRecentActivity();
    });

    return {
      loading,
      loadingActivity,
      statistics,
      recentActivity
    };
  }
};
</script>
