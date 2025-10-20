<template>
  <div
    v-if="isOpen"
    class="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto overflow-x-hidden bg-gray-900 bg-opacity-50 p-4"
    @click.self="close"
  >
    <div class="relative w-full max-w-5xl bg-white rounded-lg shadow-xl dark:bg-gray-800">
      <!-- Header -->
      <div class="flex items-center justify-between p-4 border-b dark:border-gray-700">
        <h3 class="text-xl font-semibold text-gray-900 dark:text-white">
          {{ $t("Select Image from Gallery") }}
        </h3>
        <button
          @click="close"
          type="button"
          class="text-gray-400 hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm p-1.5 dark:hover:bg-gray-700 dark:hover:text-white"
        >
          <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
            <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd"></path>
          </svg>
        </button>
      </div>

      <!-- Filters -->
      <div class="p-4 border-b dark:border-gray-700 bg-gray-50 dark:bg-gray-900">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          <!-- Search -->
          <div>
            <input
              v-model="searchQuery"
              @input="debouncedSearch"
              type="text"
              class="bg-white border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              :placeholder="$t('Search images...')"
            />
          </div>

          <!-- Category Filter -->
          <div>
            <select
              v-model="filterCategory"
              @change="fetchImages"
              class="bg-white border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            >
              <option value="">{{ $t("All Categories") }}</option>
              <option value="general">{{ $t("General") }}</option>
              <option value="course">{{ $t("Courses") }}</option>
              <option value="team">{{ $t("Team Members") }}</option>
              <option value="partner">{{ $t("Partners") }}</option>
              <option value="testimonial">{{ $t("Testimonials") }}</option>
            </select>
          </div>
        </div>
      </div>

      <!-- Loading State -->
      <div v-if="loading" class="p-8 text-center">
        <div class="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        <p class="mt-2 text-gray-600 dark:text-gray-400">{{ $t("Loading images...") }}</p>
      </div>

      <!-- Gallery Grid -->
      <div v-else-if="images.length > 0" class="p-4 max-h-[60vh] overflow-y-auto">
        <div class="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          <div
            v-for="image in images"
            :key="image.id"
            @click="selectImage(image)"
            :class="[
              'relative aspect-square rounded-lg overflow-hidden cursor-pointer border-2 transition-all',
              selectedImage?.id === image.id
                ? 'border-blue-600 ring-2 ring-blue-600'
                : 'border-transparent hover:border-blue-400'
            ]"
          >
            <img
              :src="getImageUrl(image.filePath)"
              :alt="image.altText || image.fileName"
              class="w-full h-full object-cover"
            />
            <!-- Selected Checkmark -->
            <div
              v-if="selectedImage?.id === image.id"
              class="absolute top-2 right-2 bg-blue-600 text-white rounded-full p-1"
            >
              <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
              </svg>
            </div>
            <!-- Filename Tooltip -->
            <div class="absolute bottom-0 left-0 right-0 bg-black bg-opacity-75 text-white text-xs p-1 truncate">
              {{ image.fileName }}
            </div>
          </div>
        </div>

        <!-- Pagination -->
        <div v-if="totalPages > 1" class="mt-4 flex justify-center">
          <nav class="inline-flex rounded-md shadow-sm">
            <button
              @click="changePage(currentPage - 1)"
              :disabled="currentPage === 1"
              class="px-3 py-1 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-l-lg hover:bg-gray-50 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-300 disabled:opacity-50"
            >
              &lt;
            </button>
            <span class="px-4 py-1 text-sm font-medium text-gray-700 bg-white border-t border-b border-gray-300 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-300">
              {{ currentPage }} / {{ totalPages }}
            </span>
            <button
              @click="changePage(currentPage + 1)"
              :disabled="currentPage === totalPages"
              class="px-3 py-1 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-r-lg hover:bg-gray-50 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-300 disabled:opacity-50"
            >
              &gt;
            </button>
          </nav>
        </div>
      </div>

      <!-- Empty State -->
      <div v-else class="p-12 text-center text-gray-500 dark:text-gray-400">
        <svg class="mx-auto h-16 w-16 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
        </svg>
        <p>{{ $t("No images found") }}</p>
      </div>

      <!-- Footer -->
      <div class="flex items-center justify-between p-4 border-t dark:border-gray-700">
        <div class="text-sm text-gray-600 dark:text-gray-400">
          <span v-if="selectedImage">
            {{ $t("Selected") }}: <strong>{{ selectedImage.fileName }}</strong>
          </span>
          <span v-else>{{ $t("Click an image to select") }}</span>
        </div>
        <div class="flex gap-3">
          <button
            @click="close"
            type="button"
            class="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 dark:bg-gray-600 dark:text-gray-300 dark:hover:bg-gray-500"
          >
            {{ $t("Cancel") }}
          </button>
          <button
            @click="confirmSelection"
            :disabled="!selectedImage"
            type="button"
            class="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {{ $t("Use Selected Image") }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import api from '@/services/api';
import { getImageUrl } from '@/utils/imageHelper';

export default {
  name: 'GalleryPicker',
  props: {
    modelValue: {
      type: Boolean,
      default: false
    },
    category: {
      type: String,
      default: ''
    }
  },
  emits: ['update:modelValue', 'select'],
  data() {
    return {
      loading: false,
      images: [],
      selectedImage: null,
      searchQuery: '',
      filterCategory: this.category,
      currentPage: 1,
      itemsPerPage: 20,
      totalItems: 0,
      searchTimeout: null
    };
  },
  computed: {
    isOpen() {
      return this.modelValue;
    },
    totalPages() {
      return Math.ceil(this.totalItems / this.itemsPerPage);
    }
  },
  watch: {
    isOpen(newVal) {
      if (newVal) {
        this.fetchImages();
      } else {
        this.selectedImage = null;
        this.searchQuery = '';
        this.currentPage = 1;
      }
    },
    category(newVal) {
      this.filterCategory = newVal;
      if (this.isOpen) {
        this.fetchImages();
      }
    }
  },
  methods: {
    async fetchImages() {
      this.loading = true;
      try {
        const params = {
          page: this.currentPage,
          pageSize: this.itemsPerPage,
          search: this.searchQuery,
          category: this.filterCategory
        };
        const response = await api.getGalleryItems(params);
        this.images = response.data.items || response.data;
        this.totalItems = response.data.total || this.images.length;
      } catch (error) {
        console.error('Error fetching images:', error);
        this.images = [];
      } finally {
        this.loading = false;
      }
    },

    selectImage(image) {
      this.selectedImage = image;
    },

    confirmSelection() {
      if (this.selectedImage) {
        this.$emit('select', this.selectedImage.filePath);
        this.close();
      }
    },

    close() {
      this.$emit('update:modelValue', false);
    },

    changePage(page) {
      if (page >= 1 && page <= this.totalPages) {
        this.currentPage = page;
        this.fetchImages();
      }
    },

    debouncedSearch() {
      clearTimeout(this.searchTimeout);
      this.searchTimeout = setTimeout(() => {
        this.currentPage = 1;
        this.fetchImages();
      }, 500);
    },

    getImageUrl
  }
};
</script>

<style scoped>
.aspect-square {
  aspect-ratio: 1 / 1;
}
</style>
