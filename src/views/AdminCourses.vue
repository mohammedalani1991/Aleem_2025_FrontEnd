<template>
  <div class="container mx-auto p-4">
    <h1 class="text-2xl font-bold mb-4 text-black dark:text-white">{{ $t("Manage courses") }}</h1>

    <!-- Search Input -->
    <input
      v-model="searchQuery"
      type="text"
      :placeholder="$t('Search courses by name...')"
      class="block mb-1 pt-2 ps-10 text-sm text-gray-900 border border-gray-300 rounded-lg w-80 bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
    />

    <!-- Course Management -->
    <section>
      <BaseButton
        @click="openCreateModal"
        variant="primary"
        class="mb-4"
      >
        <template #icon>
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
          </svg>
        </template>
        {{ $t("New Course") }}
      </BaseButton>

      <!-- Loading State -->
      <LoadingSpinner v-if="loading" center text="Loading courses..." />

      <!-- Table -->
      <div v-else-if="filteredCourses.length > 0" class="relative overflow-x-auto shadow-md sm:rounded-lg">
        <table class="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
          <thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr>
              <th scope="col" class="px-6 py-3">ID</th>
              <th scope="col" class="px-6 py-3">{{ $t("Name") }}</th>
              <th scope="col" class="px-6 py-3">{{ $t("Actions") }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="course in paginatedCourses" :key="course.id" class="odd:bg-white odd:dark:bg-gray-900 even:bg-gray-50 even:dark:bg-gray-800 border-b dark:border-gray-700">
              <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">{{ course.id }}</th>
              <td class="px-6 py-4">{{ course.arName }}</td>
              <td class="px-6 py-4 space-x-2 rtl:space-x-reverse">
                <BaseButton @click="editCourse(course)" variant="ghost" size="sm">
                  {{ $t("Edit") }}
                </BaseButton>
                <BaseButton @click="confirmDeleteCourse(course.id)" variant="ghost" size="sm" class="text-red-600 hover:text-red-700 dark:text-red-500">
                  {{ $t("Delete") }}
                </BaseButton>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Empty State -->
      <EmptyState
        v-if="!loading && filteredCourses.length === 0"
        :title="searchQuery ? 'No courses found' : 'No courses yet'"
        :description="searchQuery ? 'Try adjusting your search terms' : 'Get started by creating your first course'"
        :action-text="searchQuery ? '' : $t('New Course')"
        @action="openCreateModal"
      >
        <template #icon>
          <svg class="w-8 h-8 text-gray-400 dark:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
          </svg>
        </template>
      </EmptyState>

      <!-- Pagination -->
      <BasePagination
        v-if="filteredCourses.length > 0"
        :current-page="currentCoursePage"
        :total-pages="totalCoursePages"
        :total="filteredCourses.length"
        :per-page="perPage"
        @page-changed="currentCoursePage = $event"
      />
    </section>

    <!-- Modals -->
    <CourseModal
      :course="currentCourse"
      :isEditMode="isEditing"
      v-if="showModal"
      @close="showModal = false"
      @save="handleSaveCourse"
    />

    <!-- Confirm Delete Modal -->
    <ConfirmModal
      v-model="showConfirmDelete"
      :title="$t('Delete Course')"
      :message="$t('Are you sure you want to delete this course? This action cannot be undone.')"
      :confirm-text="$t('Delete')"
      :cancel-text="$t('Cancel')"
      @confirm="deleteCourse"
      @cancel="showConfirmDelete = false"
    />
  </div>
</template>

<script>
import CourseModal from '@/components/CourseModal.vue';
import ConfirmModal from '@/components/ConfirmModal.vue';
import EmptyState from '@/components/EmptyState.vue';
import BaseButton from '@/components/BaseButton.vue';
import BasePagination from '@/components/BasePagination.vue';
import LoadingSpinner from '@/components/LoadingSpinner.vue';
import api from '@/services/api';
import { useToast } from 'vue-toastification';

export default {
  name: 'CoursesView',
  components: {
    CourseModal,
    ConfirmModal,
    EmptyState,
    BaseButton,
    BasePagination,
    LoadingSpinner
  },
  setup() {
    const toast = useToast();
    return { toast };
  },
  data() {
    return {
      courses: [],
      currentCoursePage: 1,
      perPage: 6,
      showModal: false,
      currentCourse: {},
      isEditing: false,
      searchQuery: '',
      showConfirmDelete: false,
      courseToDelete: null,
      loading: false,
    };
  },
  computed: {
    filteredCourses() {
      if (this.searchQuery) {
        return this.courses.filter(course =>
          course.arName.toLowerCase().includes(this.searchQuery.toLowerCase())
        );
      }
      return this.courses;
    },
    paginatedCourses() {
      const start = (this.currentCoursePage - 1) * this.perPage;
      const end = start + this.perPage;
      return this.filteredCourses.slice(start, end);
    },
    totalCoursePages() {
      return Math.ceil(this.filteredCourses.length / this.perPage);
    },
  },
  created() {
    this.fetchCourses();
  },
  methods: {
    async fetchCourses() {
      this.loading = true;
      try {
        const response = await api.getCourses();
        // Map over the response data and format date fields
        this.courses = response.data.map(course => {
          return {
            ...course,
            startingDate: new Date(course.startingDate).toISOString().split('T')[0],
            endingDate: new Date(course.endingDate).toISOString().split('T')[0],
            dateOfRecord: new Date(course.dateOfRecord).toISOString().split('T')[0],
            lastUpdate: new Date(course.lastUpdate).toISOString().split('T')[0]
          };
        });
      } catch (error) {
        this.toast.error('Failed to load courses');
      } finally {
        this.loading = false;
      }
    },

    async handleSaveCourse(updatedCourse) {
      try {
        if (this.isEditing) {
          await api.updateCourse(updatedCourse);
          const index = this.courses.findIndex(course => course.id === updatedCourse.id);
          if (index !== -1) {
            this.courses[index] = updatedCourse;
          }
          this.toast.success('Course updated successfully');
        } else {
          const response = await api.createCourse(updatedCourse);
          this.courses.push(response.data);
          this.toast.success('Course created successfully');
        }
        this.showModal = false;
      } catch (error) {
        this.toast.error('Failed to save course');
      }
    },

    openCreateModal() {
      this.isEditing = false;
      this.currentCourse = {};
      this.showModal = true;
    },

    editCourse(course) {
      this.isEditing = true;
      this.currentCourse = { ...course };
      this.showModal = true;
    },

    confirmDeleteCourse(courseId) {
      this.courseToDelete = courseId;
      this.showConfirmDelete = true;
    },

    async deleteCourse() {
      try {
        await api.deleteCourse(this.courseToDelete);
        this.courses = this.courses.filter(course => course.id !== this.courseToDelete);
        this.toast.success('Course deleted successfully');
      } catch (error) {
        this.toast.error('Failed to delete course');
      } finally {
        this.showConfirmDelete = false;
        this.courseToDelete = null;
      }
    },
  },
};
</script>

