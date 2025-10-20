<template>
  <div class="pt-24 min-h-screen bg-gray-50 dark:bg-gray-900">
    <div class="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- Header -->
      <div class="mb-8">
        <h1 class="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          {{ $t("My Learning") }}
        </h1>
        <p class="text-gray-600 dark:text-gray-400">
          {{ $t("Track your progress and continue learning") }}
        </p>
      </div>

      <!-- Filter Tabs -->
      <div class="mb-6">
        <div class="border-b border-gray-200 dark:border-gray-700">
          <ul class="flex flex-wrap -mb-px text-sm font-medium text-center">
            <li class="mr-2">
              <button
                @click="currentFilter = 'all'"
                :class="[
                  'inline-block p-4 border-b-2 rounded-t-lg',
                  currentFilter === 'all'
                    ? 'text-blue-600 border-blue-600 dark:text-blue-500 dark:border-blue-500'
                    : 'border-transparent hover:text-gray-600 hover:border-gray-300 dark:hover:text-gray-300'
                ]"
              >
                {{ $t("All Courses") }}
                <span class="ml-2 px-2 py-0.5 text-xs rounded-full bg-gray-100 dark:bg-gray-700">
                  {{ courses.length }}
                </span>
              </button>
            </li>
            <li class="mr-2">
              <button
                @click="currentFilter = 'in-progress'"
                :class="[
                  'inline-block p-4 border-b-2 rounded-t-lg',
                  currentFilter === 'in-progress'
                    ? 'text-blue-600 border-blue-600 dark:text-blue-500 dark:border-blue-500'
                    : 'border-transparent hover:text-gray-600 hover:border-gray-300 dark:hover:text-gray-300'
                ]"
              >
                {{ $t("In Progress") }}
                <span class="ml-2 px-2 py-0.5 text-xs rounded-full bg-gray-100 dark:bg-gray-700">
                  {{ inProgressCount }}
                </span>
              </button>
            </li>
            <li class="mr-2">
              <button
                @click="currentFilter = 'completed'"
                :class="[
                  'inline-block p-4 border-b-2 rounded-t-lg',
                  currentFilter === 'completed'
                    ? 'text-blue-600 border-blue-600 dark:text-blue-500 dark:border-blue-500'
                    : 'border-transparent hover:text-gray-600 hover:border-gray-300 dark:hover:text-gray-300'
                ]"
              >
                {{ $t("Completed") }}
                <span class="ml-2 px-2 py-0.5 text-xs rounded-full bg-gray-100 dark:bg-gray-700">
                  {{ completedCount }}
                </span>
              </button>
            </li>
          </ul>
        </div>
      </div>

      <!-- Loading State -->
      <div v-if="loading" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div v-for="n in 6" :key="n" class="animate-pulse">
          <div class="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
            <div class="h-48 bg-gray-300 dark:bg-gray-700"></div>
            <div class="p-6 space-y-4">
              <div class="h-4 bg-gray-300 dark:bg-gray-700 rounded w-3/4"></div>
              <div class="h-4 bg-gray-300 dark:bg-gray-700 rounded w-1/2"></div>
              <div class="h-8 bg-gray-300 dark:bg-gray-700 rounded"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Empty State -->
      <div v-else-if="filteredCourses.length === 0" class="text-center py-16">
        <svg class="mx-auto h-24 w-24 text-gray-400 dark:text-gray-600 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
        <h3 class="text-xl font-semibold text-gray-900 dark:text-white mb-2">
          {{ currentFilter === 'all' ? $t("No courses enrolled yet") : $t("No courses in this category") }}
        </h3>
        <p class="text-gray-600 dark:text-gray-400 mb-6">
          {{ currentFilter === 'all' ? $t("Start exploring courses and begin your learning journey") : $t("Try changing the filter to see other courses") }}
        </p>
        <router-link
          v-if="currentFilter === 'all'"
          to="/courses"
          class="inline-flex items-center px-6 py-3 text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
        >
          <svg class="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          {{ $t("Explore Courses") }}
        </router-link>
      </div>

      <!-- Courses Grid -->
      <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <CourseProgressCard
          v-for="item in filteredCourses"
          :key="item.registration.id"
          :course="item.course"
          :registration="item.registration"
          @continue="continueLearning(item.course.id)"
        />
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import api from '@/services/api';
import { getUserId } from '@/services/authService';
import { showToast } from '@/services/toastService';
import CourseProgressCard from '@/components/CourseProgressCard.vue';

export default {
  name: 'MyLearning',
  components: {
    CourseProgressCard
  },
  setup() {
    const router = useRouter();
    const loading = ref(true);
    const courses = ref([]);
    const currentFilter = ref('all');

    const fetchMyCourses = async () => {
      loading.value = true;
      try {
        const userId = getUserId();
        if (!userId) {
          router.push('/login');
          return;
        }

        // Get user's course registrations
        const registrationsRes = await api.getUserCourseRegistrations(userId);
        const registrations = registrationsRes.data;

        if (!registrations || registrations.length === 0) {
          courses.value = [];
          loading.value = false;
          return;
        }

        // Fetch course details for each registration
        const coursePromises = registrations.map(async (registration) => {
          try {
            const courseRes = await api.getCourse(registration.courseId);
            return {
              registration,
              course: courseRes.data
            };
          } catch (err) {
            console.error(`Failed to fetch course ${registration.courseId}:`, err);
            return null;
          }
        });

        const coursesData = await Promise.all(coursePromises);
        courses.value = coursesData.filter(item => item !== null);
      } catch (err) {
        console.error('Failed to fetch my courses:', err);
        showToast.error('Failed to load your courses');
      } finally {
        loading.value = false;
      }
    };

    const calculateProgress = (registration, course) => {
      if (!course.totalMinutes || course.totalMinutes === 0) return 0;
      const progress = (registration.userSpentTime / course.totalMinutes) * 100;
      return Math.min(Math.round(progress), 100);
    };

    const isCompleted = (registration, course) => {
      const progress = calculateProgress(registration, course);
      return progress >= 100 || registration.isPassedExam;
    };

    const filteredCourses = computed(() => {
      if (currentFilter.value === 'all') {
        return courses.value;
      } else if (currentFilter.value === 'in-progress') {
        return courses.value.filter(item => !isCompleted(item.registration, item.course));
      } else if (currentFilter.value === 'completed') {
        return courses.value.filter(item => isCompleted(item.registration, item.course));
      }
      return courses.value;
    });

    const inProgressCount = computed(() => {
      return courses.value.filter(item => !isCompleted(item.registration, item.course)).length;
    });

    const completedCount = computed(() => {
      return courses.value.filter(item => isCompleted(item.registration, item.course)).length;
    });

    const continueLearning = (courseId) => {
      router.push(`/course/${courseId}/learn`);
    };

    onMounted(() => {
      fetchMyCourses();
    });

    return {
      loading,
      courses,
      currentFilter,
      filteredCourses,
      inProgressCount,
      completedCount,
      continueLearning
    };
  }
};
</script>
