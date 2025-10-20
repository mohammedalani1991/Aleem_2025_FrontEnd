<template>
  <div class="pt-24 min-h-screen bg-gray-50 dark:bg-gray-900">
    <div class="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- Profile Header -->
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8 mb-6">
        <div class="flex flex-col md:flex-row items-center md:items-start gap-6">
          <!-- Avatar -->
          <div class="flex-shrink-0">
            <div class="w-32 h-32 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-4xl font-bold shadow-lg">
              {{ userInitials }}
            </div>
          </div>

          <!-- User Info -->
          <div class="flex-1 text-center md:text-left">
            <h1 class="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              {{ userName }}
            </h1>
            <p class="text-gray-600 dark:text-gray-400 mb-4">
              {{ userEmail }}
            </p>

            <!-- Role Badges -->
            <div class="flex flex-wrap gap-2 justify-center md:justify-start mb-4">
              <span
                v-for="role in userRoles"
                :key="role"
                class="inline-flex items-center px-3 py-1 text-sm font-medium rounded-full"
                :class="getRoleBadgeClass(role)"
              >
                <svg class="w-4 h-4 mr-1.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clip-rule="evenodd"></path>
                </svg>
                {{ role }}
              </span>
            </div>

            <!-- Member Since -->
            <div class="flex items-center justify-center md:justify-start text-sm text-gray-500 dark:text-gray-400">
              <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clip-rule="evenodd"></path>
              </svg>
              <span>{{ $t("Member Since") }}: {{ formatDate(memberSince) }}</span>
            </div>
          </div>

          <!-- Edit Profile Button -->
          <div class="flex-shrink-0">
            <router-link
              to="/settings"
              class="inline-flex items-center px-4 py-2 text-sm font-medium text-gray-900 bg-white border border-gray-300 rounded-lg hover:bg-gray-100 focus:ring-4 focus:ring-gray-200 dark:bg-gray-800 dark:text-white dark:border-gray-600 dark:hover:bg-gray-700 dark:focus:ring-gray-700"
            >
              <svg class="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z"></path>
              </svg>
              {{ $t("Edit Profile") }}
            </router-link>
          </div>
        </div>
      </div>

      <!-- Statistics Cards -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <!-- Total Courses -->
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <div class="flex items-center justify-between mb-4">
            <div class="flex items-center justify-center w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg">
              <svg class="w-6 h-6 text-blue-600 dark:text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z"></path>
              </svg>
            </div>
          </div>
          <p class="text-sm text-gray-600 dark:text-gray-400 mb-1">{{ $t("Total Courses") }}</p>
          <p class="text-3xl font-bold text-gray-900 dark:text-white">{{ statistics.totalCourses }}</p>
        </div>

        <!-- Completed Courses -->
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <div class="flex items-center justify-between mb-4">
            <div class="flex items-center justify-center w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg">
              <svg class="w-6 h-6 text-green-600 dark:text-green-400" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
              </svg>
            </div>
          </div>
          <p class="text-sm text-gray-600 dark:text-gray-400 mb-1">{{ $t("Completed") }}</p>
          <p class="text-3xl font-bold text-gray-900 dark:text-white">{{ statistics.completedCourses }}</p>
        </div>

        <!-- Total Learning Time -->
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <div class="flex items-center justify-between mb-4">
            <div class="flex items-center justify-center w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg">
              <svg class="w-6 h-6 text-purple-600 dark:text-purple-400" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clip-rule="evenodd"></path>
              </svg>
            </div>
          </div>
          <p class="text-sm text-gray-600 dark:text-gray-400 mb-1">{{ $t("Total Learning Time") }}</p>
          <p class="text-3xl font-bold text-gray-900 dark:text-white">{{ formatHours(statistics.totalLearningTime) }}</p>
        </div>

        <!-- Certificates Earned -->
        <div class="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
          <div class="flex items-center justify-between mb-4">
            <div class="flex items-center justify-center w-12 h-12 bg-yellow-100 dark:bg-yellow-900 rounded-lg">
              <svg class="w-6 h-6 text-yellow-600 dark:text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z"></path>
                <path fill-rule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm9.707 5.707a1 1 0 00-1.414-1.414L9 12.586l-1.293-1.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
              </svg>
            </div>
          </div>
          <p class="text-sm text-gray-600 dark:text-gray-400 mb-1">{{ $t("Certificates Earned") }}</p>
          <p class="text-3xl font-bold text-gray-900 dark:text-white">{{ statistics.certificatesEarned }}</p>
        </div>
      </div>

      <!-- Recent Activity -->
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
        <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-6">{{ $t("Recent Activity") }}</h2>

        <div v-if="loading" class="space-y-4">
          <div v-for="n in 5" :key="n" class="animate-pulse flex items-center space-x-4 p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
            <div class="h-12 w-12 bg-gray-300 dark:bg-gray-700 rounded"></div>
            <div class="flex-1 space-y-2">
              <div class="h-4 bg-gray-300 dark:bg-gray-700 rounded w-3/4"></div>
              <div class="h-3 bg-gray-300 dark:bg-gray-700 rounded w-1/2"></div>
            </div>
          </div>
        </div>

        <div v-else-if="recentActivity.length === 0" class="text-center py-8">
          <svg class="mx-auto h-12 w-12 text-gray-400 dark:text-gray-600 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p class="text-gray-600 dark:text-gray-400">{{ $t("No recent activity") }}</p>
        </div>

        <div v-else class="space-y-4">
          <div
            v-for="activity in recentActivity"
            :key="activity.id"
            class="flex items-center space-x-4 p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            <img
              v-if="activity.course.image"
              :src="getImageUrl(activity.course.image)"
              :alt="activity.course.enName"
              class="h-12 w-12 rounded object-cover"
            />
            <div v-else class="h-12 w-12 bg-gray-200 dark:bg-gray-700 rounded flex items-center justify-center">
              <svg class="w-6 h-6 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clip-rule="evenodd"></path>
              </svg>
            </div>
            <div class="flex-1">
              <p class="font-medium text-gray-900 dark:text-white">
                {{ $i18n.locale === 'ar' && activity.course.arName ? activity.course.arName : activity.course.enName }}
              </p>
              <p class="text-sm text-gray-600 dark:text-gray-400">
                {{ $t("Registered on") }} {{ formatDate(activity.registration.joinDate) }}
              </p>
            </div>
            <router-link
              :to="`/course/${activity.course.id}/learn`"
              class="text-blue-600 hover:text-blue-700 dark:text-blue-500 dark:hover:text-blue-400 font-medium text-sm"
            >
              {{ $t("Continue") }} →
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue';
import jwtDecode from 'jwt-decode';
import api from '@/services/api';
import { getToken, getUserId, getUserRoles } from '@/services/authService';
import { getImageUrl } from '@/utils/imageHelper';
import { showToast } from '@/services/toastService';

export default {
  name: 'UserProfile',
  setup() {
    const loading = ref(true);
    const userName = ref('');
    const userEmail = ref('');
    const userInitials = ref('U');
    const memberSince = ref(null);
    const userRoles = ref([]);
    const statistics = ref({
      totalCourses: 0,
      completedCourses: 0,
      totalLearningTime: 0,
      certificatesEarned: 0
    });
    const recentActivity = ref([]);

    const fetchUserProfile = async () => {
      loading.value = true;
      try {
        const token = getToken();
        if (token) {
          const decoded = jwtDecode(token);

          // Extract user info
          userName.value = decoded.name ||
            decoded['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name'] ||
            decoded.unique_name ||
            'User';

          userEmail.value = decoded.email ||
            decoded['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress'] ||
            'user@example.com';

          // Generate initials
          const nameParts = userName.value.split(' ');
          if (nameParts.length >= 2) {
            userInitials.value = (nameParts[0][0] + nameParts[1][0]).toUpperCase();
          } else if (nameParts.length === 1 && nameParts[0].length > 0) {
            userInitials.value = nameParts[0][0].toUpperCase();
          }

          // Get roles
          userRoles.value = getUserRoles();

          // Member since (can be extracted from JWT if available, or use current date as fallback)
          memberSince.value = decoded.iat ? new Date(decoded.iat * 1000) : new Date();
        }

        // Fetch user's course statistics
        const userId = getUserId();
        if (userId) {
          const registrationsRes = await api.getUserCourseRegistrations(userId);
          const registrations = registrationsRes.data || [];

          // Fetch course details for statistics and recent activity
          const coursePromises = registrations.map(async (registration) => {
            try {
              const courseRes = await api.getCourse(registration.courseId);
              return {
                registration,
                course: courseRes.data
              };
            } catch (err) {
              return null;
            }
          });

          const coursesData = (await Promise.all(coursePromises)).filter(item => item !== null);

          // Calculate statistics
          statistics.value.totalCourses = coursesData.length;
          statistics.value.completedCourses = coursesData.filter(item => {
            const progress = item.course.totalMinutes > 0
              ? (item.registration.userSpentTime / item.course.totalMinutes) * 100
              : 0;
            return progress >= 100 || item.registration.isPassedExam;
          }).length;
          statistics.value.totalLearningTime = coursesData.reduce(
            (sum, item) => sum + (item.registration.userSpentTime || 0),
            0
          );
          statistics.value.certificatesEarned = coursesData.filter(
            item => item.registration.isPassedExam
          ).length;

          // Recent activity (last 5 registrations)
          recentActivity.value = coursesData
            .sort((a, b) => new Date(b.registration.joinDate) - new Date(a.registration.joinDate))
            .slice(0, 5);
        }
      } catch (err) {
        console.error('Failed to fetch profile:', err);
        showToast.error('Failed to load profile');
      } finally {
        loading.value = false;
      }
    };

    const getRoleBadgeClass = (role) => {
      if (role === 'Admins') {
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
      } else if (role === 'Instructors') {
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300';
      }
      return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300';
    };

    const formatDate = (dateString) => {
      if (!dateString) return '-';
      try {
        const date = new Date(dateString);
        return new Intl.DateTimeFormat('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        }).format(date);
      } catch (e) {
        return dateString;
      }
    };

    const formatHours = (minutes) => {
      const hours = Math.floor(minutes / 60);
      if (hours === 0) {
        return `${minutes}m`;
      }
      return `${hours}h`;
    };

    onMounted(() => {
      fetchUserProfile();
    });

    return {
      loading,
      userName,
      userEmail,
      userInitials,
      memberSince,
      userRoles,
      statistics,
      recentActivity,
      getRoleBadgeClass,
      formatDate,
      formatHours,
      getImageUrl
    };
  }
};
</script>
