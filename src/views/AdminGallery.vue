<template>
  <div class="container mx-auto p-4">
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-2xl font-bold text-black dark:text-white">{{ $t("Media Gallery") }}</h1>
    </div>

    <!-- Upload Section -->
    <div class="bg-white dark:bg-gray-800 shadow-md rounded-lg p-6 mb-6">
      <h2 class="text-xl font-semibold mb-4 text-gray-900 dark:text-white">{{ $t("Upload Images") }}</h2>

      <!-- Drag & Drop Area -->
      <div
        @drop.prevent="handleDrop"
        @dragover.prevent="isDragging = true"
        @dragleave.prevent="isDragging = false"
        :class="[
          'border-2 border-dashed rounded-lg p-8 text-center transition-colors',
          isDragging
            ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
            : 'border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500'
        ]"
      >
        <svg class="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
          <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
        <div class="mt-4">
          <label class="cursor-pointer">
            <span class="mt-2 block text-sm font-medium text-gray-900 dark:text-white">
              {{ $t("Drop images here or") }}
              <span class="text-blue-600 hover:text-blue-500">{{ $t("browse") }}</span>
            </span>
            <input
              ref="fileInput"
              type="file"
              multiple
              accept="image/*"
              class="hidden"
              @change="handleFileSelect"
            />
          </label>
        </div>
        <p class="text-xs text-gray-500 dark:text-gray-400 mt-2">{{ $t("PNG, JPG, GIF up to 5MB") }}</p>
      </div>

      <!-- Upload Progress -->
      <div v-if="uploadingFiles.length > 0" class="mt-4 space-y-2">
        <div v-for="(upload, index) in uploadingFiles" :key="index" class="flex items-center gap-3 bg-gray-50 dark:bg-gray-700 p-3 rounded-lg">
          <div class="flex-1">
            <p class="text-sm font-medium text-gray-900 dark:text-white">{{ upload.name }}</p>
            <div class="mt-1 w-full bg-gray-200 rounded-full h-2 dark:bg-gray-600">
              <div class="bg-blue-600 h-2 rounded-full" :style="{ width: upload.progress + '%' }"></div>
            </div>
          </div>
          <span class="text-sm text-gray-500 dark:text-gray-400">{{ upload.progress }}%</span>
        </div>
      </div>

      <!-- Category Filter for Upload -->
      <div class="mt-4">
        <label class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
          {{ $t("Default Category for Uploads") }}
        </label>
        <select
          v-model="uploadCategory"
          class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full md:w-64 p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
        >
          <option value="general">{{ $t("General") }}</option>
          <option value="course">{{ $t("Courses") }}</option>
          <option value="team">{{ $t("Team Members") }}</option>
          <option value="partner">{{ $t("Partners") }}</option>
          <option value="testimonial">{{ $t("Testimonials") }}</option>
        </select>
      </div>
    </div>

    <!-- Filters Section -->
    <div class="bg-white dark:bg-gray-800 shadow-md rounded-lg p-4 mb-6">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <!-- Search -->
        <div>
          <label for="search" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
            {{ $t("Search") }}
          </label>
          <input
            v-model="filters.search"
            @input="debouncedSearch"
            type="text"
            id="search"
            class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            :placeholder="$t('Search by filename...')"
          />
        </div>

        <!-- Category Filter -->
        <div>
          <label for="categoryFilter" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
            {{ $t("Category") }}
          </label>
          <select
            v-model="filters.category"
            @change="fetchGalleryItems"
            id="categoryFilter"
            class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
          >
            <option value="">{{ $t("All Categories") }}</option>
            <option value="general">{{ $t("General") }}</option>
            <option value="course">{{ $t("Courses") }}</option>
            <option value="team">{{ $t("Team Members") }}</option>
            <option value="partner">{{ $t("Partners") }}</option>
            <option value="testimonial">{{ $t("Testimonials") }}</option>
          </select>
        </div>

        <!-- Sort -->
        <div>
          <label for="sort" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
            {{ $t("Sort By") }}
          </label>
          <select
            v-model="filters.sort"
            @change="fetchGalleryItems"
            id="sort"
            class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
          >
            <option value="newest">{{ $t("Newest First") }}</option>
            <option value="oldest">{{ $t("Oldest First") }}</option>
            <option value="name">{{ $t("Name (A-Z)") }}</option>
            <option value="size">{{ $t("File Size") }}</option>
          </select>
        </div>
      </div>
    </div>

    <!-- Loading State -->
    <LoadingSpinner v-if="loading" center text="Loading gallery..." />

    <!-- Gallery Grid -->
    <div v-else-if="galleryItems.length > 0" class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
      <div
        v-for="item in galleryItems"
        :key="item.id"
        class="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow group"
      >
        <!-- Image Preview -->
        <div class="relative aspect-square bg-gray-100 dark:bg-gray-700">
          <img
            :src="getImageUrl(item.filePath)"
            :alt="item.altText || item.fileName"
            class="w-full h-full object-cover"
            @click="openPreview(item)"
          />
          <!-- Hover Overlay -->
          <div class="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-opacity flex items-center justify-center opacity-0 group-hover:opacity-100">
            <button
              @click="openPreview(item)"
              class="text-white hover:text-gray-200"
            >
              <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
              </svg>
            </button>
          </div>
          <!-- Category Badge -->
          <span class="absolute top-2 right-2 px-2 py-1 text-xs font-medium rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300">
            {{ item.category || 'general' }}
          </span>
        </div>

        <!-- Image Info -->
        <div class="p-3">
          <p class="text-sm font-medium text-gray-900 dark:text-white truncate" :title="item.fileName">
            {{ item.fileName }}
          </p>
          <p class="text-xs text-gray-500 dark:text-gray-400 mt-1">
            {{ formatFileSize(item.fileSize) }}
          </p>
          <p class="text-xs text-gray-500 dark:text-gray-400">
            {{ formatDate(item.uploadedAt) }}
          </p>

          <!-- Action Buttons -->
          <div class="mt-3 flex gap-2">
            <button
              @click="copyToClipboard(item.filePath)"
              class="flex-1 text-xs bg-blue-600 hover:bg-blue-700 text-white px-2 py-1.5 rounded flex items-center justify-center gap-1"
              :title="$t('Copy URL')"
            >
              <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"></path>
              </svg>
              {{ $t("Copy") }}
            </button>
            <button
              @click="openEditModal(item)"
              class="text-xs bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-900 dark:text-white px-2 py-1.5 rounded"
              :title="$t('Edit')"
            >
              <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
              </svg>
            </button>
            <button
              @click="confirmDelete(item)"
              class="text-xs bg-red-600 hover:bg-red-700 text-white px-2 py-1.5 rounded"
              :title="$t('Delete')"
            >
              <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Empty State -->
    <div v-else class="text-center py-12">
      <svg class="mx-auto h-24 w-24 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
      </svg>
      <h3 class="mt-2 text-lg font-medium text-gray-900 dark:text-white">{{ $t("No images in gallery") }}</h3>
      <p class="mt-1 text-sm text-gray-500 dark:text-gray-400">{{ $t("Upload your first image to get started.") }}</p>
    </div>

    <!-- Pagination -->
    <div v-if="totalPages > 1" class="mt-6 flex justify-center">
      <nav class="inline-flex rounded-md shadow-sm">
        <button
          @click="changePage(currentPage - 1)"
          :disabled="currentPage === 1"
          class="px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-l-lg hover:bg-gray-50 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {{ $t("Previous") }}
        </button>
        <span class="px-4 py-2 text-sm font-medium text-gray-700 bg-white border-t border-b border-gray-300 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-300">
          {{ $t("Page") }} {{ currentPage }} {{ $t("of") }} {{ totalPages }}
        </span>
        <button
          @click="changePage(currentPage + 1)"
          :disabled="currentPage === totalPages"
          class="px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-r-lg hover:bg-gray-50 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {{ $t("Next") }}
        </button>
      </nav>
    </div>

    <!-- Edit Modal -->
    <div
      v-if="showEditModal"
      class="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto overflow-x-hidden bg-gray-900 bg-opacity-50"
      @click.self="closeEditModal"
    >
      <div class="relative p-4 w-full max-w-md">
        <div class="relative bg-white rounded-lg shadow dark:bg-gray-700">
          <div class="flex items-center justify-between p-4 border-b dark:border-gray-600">
            <h3 class="text-xl font-semibold text-gray-900 dark:text-white">
              {{ $t("Edit Image Details") }}
            </h3>
            <button
              @click="closeEditModal"
              type="button"
              class="text-gray-400 hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm p-1.5 dark:hover:bg-gray-600 dark:hover:text-white"
            >
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd"></path>
              </svg>
            </button>
          </div>
          <form @submit.prevent="handleUpdate" class="p-4 space-y-4">
            <div>
              <label class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                {{ $t("Title") }}
              </label>
              <input
                v-model="editForm.title"
                type="text"
                class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:text-white"
              />
            </div>
            <div>
              <label class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                {{ $t("Alt Text") }}
              </label>
              <input
                v-model="editForm.altText"
                type="text"
                class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:text-white"
              />
            </div>
            <div>
              <label class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                {{ $t("Category") }}
              </label>
              <select
                v-model="editForm.category"
                class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:text-white"
              >
                <option value="general">{{ $t("General") }}</option>
                <option value="course">{{ $t("Courses") }}</option>
                <option value="team">{{ $t("Team Members") }}</option>
                <option value="partner">{{ $t("Partners") }}</option>
                <option value="testimonial">{{ $t("Testimonials") }}</option>
              </select>
            </div>
            <div class="flex justify-end gap-3">
              <button
                @click="closeEditModal"
                type="button"
                class="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 dark:bg-gray-600 dark:text-gray-300 dark:hover:bg-gray-500"
              >
                {{ $t("Cancel") }}
              </button>
              <button
                type="submit"
                :disabled="saving"
                class="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:opacity-50"
              >
                {{ saving ? $t("Saving...") : $t("Save") }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>

    <!-- Delete Confirmation Modal -->
    <div
      v-if="showDeleteModal"
      class="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto overflow-x-hidden bg-gray-900 bg-opacity-50"
      @click.self="showDeleteModal = false"
    >
      <div class="relative p-4 w-full max-w-md">
        <div class="relative bg-white rounded-lg shadow dark:bg-gray-700">
          <div class="p-6 text-center">
            <svg class="mx-auto mb-4 text-gray-400 w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
            <h3 class="mb-5 text-lg font-normal text-gray-500 dark:text-gray-400">
              {{ $t("Are you sure you want to delete this image?") }}
            </h3>
            <div class="flex justify-center gap-4">
              <button
                @click="handleDelete"
                :disabled="deleting"
                class="px-5 py-2.5 text-sm font-medium text-white bg-red-600 hover:bg-red-700 rounded-lg disabled:opacity-50"
              >
                {{ deleting ? $t("Deleting...") : $t("Yes, delete") }}
              </button>
              <button
                @click="showDeleteModal = false"
                class="px-5 py-2.5 text-sm font-medium text-gray-700 bg-gray-200 hover:bg-gray-300 rounded-lg dark:bg-gray-600 dark:text-gray-300 dark:hover:bg-gray-500"
              >
                {{ $t("Cancel") }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Image Preview Modal -->
    <div
      v-if="showPreviewModal"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-90 p-4"
      @click="showPreviewModal = false"
    >
      <div class="relative max-w-6xl max-h-full" @click.stop>
        <button
          @click="showPreviewModal = false"
          class="absolute -top-10 right-0 text-white hover:text-gray-300"
        >
          <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
          </svg>
        </button>
        <img
          v-if="previewItem"
          :src="getImageUrl(previewItem.filePath)"
          :alt="previewItem.altText || previewItem.fileName"
          class="max-w-full max-h-[90vh] object-contain"
        />
      </div>
    </div>
  </div>
</template>

<script>
import LoadingSpinner from '@/components/LoadingSpinner.vue';
import api from '@/services/api';
import { useToast } from 'vue-toastification';
import { getImageUrl } from '@/utils/imageHelper';

export default {
  name: 'AdminGallery',
  components: {
    LoadingSpinner
  },
  setup() {
    const toast = useToast();
    return { toast };
  },
  data() {
    return {
      loading: false,
      saving: false,
      deleting: false,
      isDragging: false,
      galleryItems: [],
      uploadingFiles: [],
      uploadCategory: 'general',
      filters: {
        search: '',
        category: '',
        sort: 'newest'
      },
      currentPage: 1,
      itemsPerPage: 24,
      totalItems: 0,
      showEditModal: false,
      showDeleteModal: false,
      showPreviewModal: false,
      editForm: {
        id: null,
        title: '',
        altText: '',
        category: 'general'
      },
      itemToDelete: null,
      previewItem: null,
      searchTimeout: null
    };
  },
  computed: {
    totalPages() {
      return Math.ceil(this.totalItems / this.itemsPerPage);
    }
  },
  created() {
    this.fetchGalleryItems();
  },
  methods: {
    async fetchGalleryItems() {
      this.loading = true;
      try {
        const params = {
          page: this.currentPage,
          pageSize: this.itemsPerPage,
          search: this.filters.search,
          category: this.filters.category,
          sort: this.filters.sort
        };
        const response = await api.getGalleryItems(params);
        this.galleryItems = response.data.items || response.data;
        this.totalItems = response.data.total || this.galleryItems.length;
      } catch (error) {
        console.error('Error fetching gallery items:', error);
        this.toast.error(this.$t('Failed to load gallery items'));
      } finally {
        this.loading = false;
      }
    },

    handleFileSelect(event) {
      const files = Array.from(event.target.files);
      this.uploadFiles(files);
      event.target.value = ''; // Reset input
    },

    handleDrop(event) {
      this.isDragging = false;
      const files = Array.from(event.dataTransfer.files).filter(file => file.type.startsWith('image/'));
      if (files.length > 0) {
        this.uploadFiles(files);
      } else {
        this.toast.warning(this.$t('Please drop image files only'));
      }
    },

    async uploadFiles(files) {
      // Validate file sizes
      const maxSize = 5 * 1024 * 1024; // 5MB
      const validFiles = files.filter(file => {
        if (file.size > maxSize) {
          this.toast.error(`${file.name} ${this.$t('exceeds 5MB limit')}`);
          return false;
        }
        return true;
      });

      if (validFiles.length === 0) return;

      // Add to uploading list
      validFiles.forEach(file => {
        this.uploadingFiles.push({
          name: file.name,
          progress: 0
        });
      });

      try {
        // Upload files
        await api.uploadMultipleGalleryImages(validFiles, this.uploadCategory);

        // Update progress to 100%
        this.uploadingFiles.forEach(upload => {
          upload.progress = 100;
        });

        // Clear uploading list after a delay
        setTimeout(() => {
          this.uploadingFiles = [];
        }, 1000);

        this.toast.success(this.$t('Images uploaded successfully!'));
        await this.fetchGalleryItems();
      } catch (error) {
        console.error('Error uploading files:', error);
        this.toast.error(this.$t('Failed to upload images'));
        this.uploadingFiles = [];
      }
    },

    async copyToClipboard(filePath) {
      const fullUrl = getImageUrl(filePath);
      try {
        await navigator.clipboard.writeText(fullUrl);
        this.toast.success(this.$t('URL copied to clipboard!'));
      } catch (error) {
        console.error('Failed to copy:', error);
        this.toast.error(this.$t('Failed to copy URL'));
      }
    },

    openEditModal(item) {
      this.editForm = {
        id: item.id,
        title: item.title || '',
        altText: item.altText || '',
        category: item.category || 'general'
      };
      this.showEditModal = true;
    },

    closeEditModal() {
      this.showEditModal = false;
      this.editForm = {
        id: null,
        title: '',
        altText: '',
        category: 'general'
      };
    },

    async handleUpdate() {
      this.saving = true;
      try {
        await api.updateGalleryItem(this.editForm.id, this.editForm);
        this.toast.success(this.$t('Image updated successfully!'));
        this.closeEditModal();
        await this.fetchGalleryItems();
      } catch (error) {
        console.error('Error updating image:', error);
        this.toast.error(this.$t('Failed to update image'));
      } finally {
        this.saving = false;
      }
    },

    confirmDelete(item) {
      this.itemToDelete = item;
      this.showDeleteModal = true;
    },

    async handleDelete() {
      this.deleting = true;
      try {
        await api.deleteGalleryItem(this.itemToDelete.id);
        this.toast.success(this.$t('Image deleted successfully!'));
        this.showDeleteModal = false;
        this.itemToDelete = null;
        await this.fetchGalleryItems();
      } catch (error) {
        console.error('Error deleting image:', error);
        this.toast.error(this.$t('Failed to delete image'));
      } finally {
        this.deleting = false;
      }
    },

    openPreview(item) {
      this.previewItem = item;
      this.showPreviewModal = true;
    },

    changePage(page) {
      if (page >= 1 && page <= this.totalPages) {
        this.currentPage = page;
        this.fetchGalleryItems();
      }
    },

    debouncedSearch() {
      clearTimeout(this.searchTimeout);
      this.searchTimeout = setTimeout(() => {
        this.currentPage = 1;
        this.fetchGalleryItems();
      }, 500);
    },

    formatFileSize(bytes) {
      if (bytes === 0) return '0 Bytes';
      const k = 1024;
      const sizes = ['Bytes', 'KB', 'MB', 'GB'];
      const i = Math.floor(Math.log(bytes) / Math.log(k));
      return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
    },

    formatDate(dateString) {
      if (!dateString) return '';
      const date = new Date(dateString);
      return new Intl.DateTimeFormat(this.$i18n?.locale || 'en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      }).format(date);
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
