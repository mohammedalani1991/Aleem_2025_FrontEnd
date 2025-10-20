<template>
  <div class="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
    <!-- Course Image -->
    <router-link :to="`/courses/${course.id}`" class="block relative">
      <img
        v-if="course.image"
        :src="getImageUrl(course.image)"
        :alt="displayName"
        class="w-full h-48 object-cover"
      />
      <div v-else class="w-full h-48 bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
        <svg class="w-16 h-16 text-gray-400 dark:text-gray-500" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clip-rule="evenodd"></path>
        </svg>
      </div>

      <!-- Completion Badge -->
      <div v-if="isCompleted" class="absolute top-4 right-4">
        <span class="inline-flex items-center px-3 py-1 text-sm font-medium text-green-800 bg-green-100 rounded-full dark:bg-green-900 dark:text-green-300">
          <svg class="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
          </svg>
          {{ $t("Completed") }}
        </span>
      </div>
    </router-link>

    <!-- Course Info -->
    <div class="p-6">
      <!-- Course Title -->
      <router-link :to="`/courses/${course.id}`">
        <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2 hover:text-blue-600 dark:hover:text-blue-500">
          {{ displayName }}
        </h3>
      </router-link>

      <!-- Course Category -->
      <p v-if="course.courseCategory" class="text-sm text-gray-600 dark:text-gray-400 mb-4">
        {{ course.courseCategory.name }}
      </p>

      <!-- Progress Bar -->
      <div class="mb-4">
        <div class="flex justify-between items-center mb-2">
          <span class="text-sm font-medium text-gray-700 dark:text-gray-300">
            {{ $t("Progress") }}
          </span>
          <span class="text-sm font-semibold text-blue-600 dark:text-blue-500">
            {{ progressPercentage }}%
          </span>
        </div>
        <div class="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700">
          <div
            class="h-2.5 rounded-full transition-all duration-300"
            :class="progressPercentage >= 100 ? 'bg-green-600' : 'bg-blue-600'"
            :style="{ width: `${progressPercentage}%` }"
          ></div>
        </div>
      </div>

      <!-- Last Accessed -->
      <div class="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-4">
        <svg class="w-4 h-4 mr-1.5" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clip-rule="evenodd"></path>
        </svg>
        <span>{{ $t("Last Accessed") }}: {{ formatDate(registration.lastAccessDate || registration.joinDate) }}</span>
      </div>

      <!-- Time Spent -->
      <div class="flex items-center justify-between text-sm mb-4">
        <span class="text-gray-600 dark:text-gray-400">
          {{ $t("Time Spent") }}: {{ formatDuration(registration.userSpentTime) }}
        </span>
        <span class="text-gray-600 dark:text-gray-400">
          / {{ formatDuration(course.totalMinutes) }}
        </span>
      </div>

      <!-- Action Button -->
      <button
        @click="$emit('continue')"
        class="w-full inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800 transition-colors"
      >
        <svg class="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clip-rule="evenodd"></path>
        </svg>
        {{ isCompleted ? $t("Review Course") : $t("Continue Learning") }}
      </button>
    </div>
  </div>
</template>

<script>
import { computed } from 'vue';
import { getImageUrl } from '@/utils/imageHelper';
import { useI18n } from 'vue-i18n';

export default {
  name: 'CourseProgressCard',
  props: {
    course: {
      type: Object,
      required: true
    },
    registration: {
      type: Object,
      required: true
    }
  },
  emits: ['continue'],
  setup(props) {
    const { locale } = useI18n();

    const displayName = computed(() => {
      return locale.value === 'ar' && props.course.arName
        ? props.course.arName
        : props.course.enName || props.course.arName;
    });

    const progressPercentage = computed(() => {
      if (!props.course.totalMinutes || props.course.totalMinutes === 0) return 0;
      const progress = (props.registration.userSpentTime / props.course.totalMinutes) * 100;
      return Math.min(Math.round(progress), 100);
    });

    const isCompleted = computed(() => {
      return progressPercentage.value >= 100 || props.registration.isPassedExam;
    });

    const formatDate = (dateString) => {
      if (!dateString) return '-';
      try {
        const date = new Date(dateString);
        return new Intl.DateTimeFormat(locale.value, {
          year: 'numeric',
          month: 'short',
          day: 'numeric'
        }).format(date);
      } catch (e) {
        return dateString;
      }
    };

    const formatDuration = (minutes) => {
      if (!minutes && minutes !== 0) return '-';
      const hours = Math.floor(minutes / 60);
      const mins = minutes % 60;
      if (hours > 0) {
        return `${hours}h ${mins}m`;
      }
      return `${mins}m`;
    };

    return {
      displayName,
      progressPercentage,
      isCompleted,
      formatDate,
      formatDuration,
      getImageUrl
    };
  }
};
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
