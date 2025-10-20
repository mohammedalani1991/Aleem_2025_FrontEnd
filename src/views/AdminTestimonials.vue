<template>
  <div class="container mx-auto p-4">
    <h1 class="text-2xl font-bold mb-4 text-black dark:text-white">{{ $t("Manage Testimonials") }}</h1>

    <!-- Search Input -->
    <input
      v-model="searchQuery"
      type="text"
      :placeholder="$t('Search testimonials by student name...')"
      class="block mb-1 pt-2 ps-10 text-sm text-gray-900 border border-gray-300 rounded-lg w-80 bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
    />

    <!-- Testimonial Management -->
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
        {{ $t("New Testimonial") }}
      </BaseButton>

      <!-- Loading State -->
      <LoadingSpinner v-if="loading" center text="Loading testimonials..." />

      <!-- Table -->
      <div v-else-if="filteredTestimonials.length > 0" class="relative overflow-x-auto shadow-md sm:rounded-lg">
        <table class="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
          <thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr>
              <th scope="col" class="px-6 py-3">{{ $t("Photo") }}</th>
              <th scope="col" class="px-6 py-3">{{ $t("Student Name") }}</th>
              <th scope="col" class="px-6 py-3">{{ $t("Course Name") }}</th>
              <th scope="col" class="px-6 py-3">{{ $t("Rating") }}</th>
              <th scope="col" class="px-6 py-3">{{ $t("Review") }}</th>
              <th scope="col" class="px-6 py-3">{{ $t("Status") }}</th>
              <th scope="col" class="px-6 py-3">{{ $t("Actions") }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="testimonial in paginatedTestimonials" :key="testimonial.id" class="odd:bg-white odd:dark:bg-gray-900 even:bg-gray-50 even:dark:bg-gray-800 border-b dark:border-gray-700">
              <td class="px-6 py-4">
                <img v-if="testimonial.studentImage" :src="testimonial.studentImage" :alt="testimonial.studentName" class="w-12 h-12 rounded-full object-cover" />
                <div v-else class="w-12 h-12 rounded-full bg-gray-300 dark:bg-gray-600 flex items-center justify-center">
                  <svg class="w-6 h-6 text-gray-500 dark:text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clip-rule="evenodd" />
                  </svg>
                </div>
              </td>
              <td class="px-6 py-4 font-medium text-gray-900 dark:text-white">{{ testimonial.studentName }}</td>
              <td class="px-6 py-4">{{ testimonial.courseName }}</td>
              <td class="px-6 py-4">
                <div class="flex items-center gap-1">
                  <svg
                    v-for="star in 5"
                    :key="star"
                    class="w-4 h-4"
                    :class="star <= testimonial.rating ? 'text-yellow-400' : 'text-gray-300 dark:text-gray-600'"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span class="ml-1 text-gray-600 dark:text-gray-400">({{ testimonial.rating }})</span>
                </div>
              </td>
              <td class="px-6 py-4 max-w-xs truncate" :title="testimonial.review">{{ testimonial.review }}</td>
              <td class="px-6 py-4">
                <span :class="testimonial.isActive ? 'text-green-600 dark:text-green-500' : 'text-red-600 dark:text-red-500'">
                  {{ testimonial.isActive ? $t('Active') : $t('Inactive') }}
                </span>
              </td>
              <td class="px-6 py-4 space-x-2 rtl:space-x-reverse">
                <BaseButton @click="editTestimonial(testimonial)" variant="ghost" size="sm">
                  {{ $t("Edit") }}
                </BaseButton>
                <BaseButton @click="confirmDeleteTestimonial(testimonial.id)" variant="ghost" size="sm" class="text-red-600 hover:text-red-700 dark:text-red-500">
                  {{ $t("Delete") }}
                </BaseButton>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Empty State -->
      <EmptyState
        v-if="!loading && filteredTestimonials.length === 0"
        :title="searchQuery ? $t('No testimonials found') : $t('No testimonials yet')"
        :description="searchQuery ? $t('Try adjusting your search terms') : $t('Get started by creating your first testimonial')"
        :action-text="searchQuery ? '' : $t('New Testimonial')"
        @action="openCreateModal"
      >
        <template #icon>
          <svg class="w-8 h-8 text-gray-400 dark:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
          </svg>
        </template>
      </EmptyState>

      <!-- Pagination -->
      <BasePagination
        v-if="filteredTestimonials.length > 0"
        :current-page="currentPage"
        :total-pages="totalPages"
        :total="filteredTestimonials.length"
        :per-page="perPage"
        @page-changed="currentPage = $event"
      />
    </section>

    <!-- Modals -->
    <TestimonialModal
      :testimonial="currentTestimonial"
      :isEditMode="isEditing"
      v-if="showModal"
      @close="showModal = false"
      @save="handleSaveTestimonial"
    />

    <!-- Confirm Delete Modal -->
    <ConfirmModal
      v-model="showConfirmDelete"
      :title="$t('Delete Testimonial')"
      :message="$t('Are you sure you want to delete this testimonial? This action cannot be undone.')"
      :confirm-text="$t('Delete')"
      :cancel-text="$t('Cancel')"
      @confirm="deleteTestimonial"
      @cancel="showConfirmDelete = false"
    />
  </div>
</template>

<script>
import TestimonialModal from '@/components/TestimonialModal.vue';
import ConfirmModal from '@/components/ConfirmModal.vue';
import EmptyState from '@/components/EmptyState.vue';
import BaseButton from '@/components/BaseButton.vue';
import BasePagination from '@/components/BasePagination.vue';
import LoadingSpinner from '@/components/LoadingSpinner.vue';
import api from '@/services/api';
import { useToast } from 'vue-toastification';

export default {
  name: 'AdminTestimonialsView',
  components: {
    TestimonialModal,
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
      testimonials: [],
      currentPage: 1,
      perPage: 10,
      showModal: false,
      currentTestimonial: {},
      isEditing: false,
      searchQuery: '',
      showConfirmDelete: false,
      testimonialToDelete: null,
      loading: false,
    };
  },
  computed: {
    filteredTestimonials() {
      if (this.searchQuery) {
        return this.testimonials.filter(testimonial =>
          testimonial.studentName.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
          testimonial.enStudentName.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
          testimonial.courseName.toLowerCase().includes(this.searchQuery.toLowerCase())
        );
      }
      return this.testimonials;
    },
    paginatedTestimonials() {
      const start = (this.currentPage - 1) * this.perPage;
      const end = start + this.perPage;
      return this.filteredTestimonials.slice(start, end);
    },
    totalPages() {
      return Math.ceil(this.filteredTestimonials.length / this.perPage);
    },
  },
  created() {
    this.fetchTestimonials();
  },
  methods: {
    async fetchTestimonials() {
      this.loading = true;
      try {
        const response = await api.getTestimonials();
        this.testimonials = response.data;
      } catch (error) {
        this.toast.error(this.$t('Failed to load testimonials'));
      } finally {
        this.loading = false;
      }
    },

    async handleSaveTestimonial(payload) {
      try {
        const { testimonialData, file } = payload;

        if (this.isEditing) {
          // Update existing testimonial
          if (file) {
            // If file is provided, send FormData with both file and testimonial data
            await api.updateTestimonialWithFile(testimonialData.id, testimonialData, file);
          } else {
            // Otherwise, just send testimonial data
            await api.updateTestimonial(testimonialData.id, testimonialData);
          }
          this.toast.success(this.$t('Testimonial updated successfully'));
        } else {
          // Create new testimonial
          if (file) {
            // If file is provided, send FormData with both file and testimonial data
            await api.createTestimonialWithFile(testimonialData, file);
          } else {
            // Otherwise, just send testimonial data
            await api.createTestimonial(testimonialData);
          }
          this.toast.success(this.$t('Testimonial created successfully'));
        }

        this.showModal = false;
        await this.fetchTestimonials(); // Refresh the list
      } catch (error) {
        console.error('Error saving testimonial:', error);
        this.toast.error(this.$t('Failed to save testimonial'));
      }
    },

    openCreateModal() {
      this.isEditing = false;
      this.currentTestimonial = {
        id: 0,
        studentName: '',
        enStudentName: '',
        studentImage: '',
        courseName: '',
        enCourseName: '',
        rating: 5,
        review: '',
        enReview: '',
        isActive: true
      };
      this.showModal = true;
    },

    editTestimonial(testimonial) {
      this.isEditing = true;
      this.currentTestimonial = { ...testimonial };
      this.showModal = true;
    },

    confirmDeleteTestimonial(testimonialId) {
      this.testimonialToDelete = testimonialId;
      this.showConfirmDelete = true;
    },

    async deleteTestimonial() {
      try {
        await api.deleteTestimonial(this.testimonialToDelete);
        this.testimonials = this.testimonials.filter(testimonial => testimonial.id !== this.testimonialToDelete);
        this.toast.success(this.$t('Testimonial deleted successfully'));
      } catch (error) {
        this.toast.error(this.$t('Failed to delete testimonial'));
      } finally {
        this.showConfirmDelete = false;
        this.testimonialToDelete = null;
      }
    },
  },
};
</script>
