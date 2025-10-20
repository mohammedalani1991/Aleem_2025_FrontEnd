<template>
  <div>
    <label v-if="label" :for="inputId" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
      {{ label }}
      <span v-if="required" class="text-red-500">*</span>
    </label>

    <!-- URL Input with Actions -->
    <div class="flex gap-2 mb-2">
      <input
        :id="inputId"
        v-model="imageUrl"
        @input="handleInput"
        type="text"
        :required="required"
        :placeholder="placeholder"
        class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
      />

      <!-- Browse Gallery Button -->
      <button
        @click="showGalleryPicker = true"
        type="button"
        class="px-4 py-2.5 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800 whitespace-nowrap"
        :title="$t('Browse Gallery')"
      >
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
        </svg>
      </button>

      <!-- Quick Upload Button -->
      <button
        @click="triggerFileInput"
        type="button"
        class="px-4 py-2.5 text-sm font-medium text-gray-900 bg-white border border-gray-300 rounded-lg hover:bg-gray-100 focus:ring-4 focus:outline-none focus:ring-gray-200 dark:bg-gray-700 dark:text-white dark:border-gray-600 dark:hover:bg-gray-600 dark:hover:border-gray-600 dark:focus:ring-gray-700 whitespace-nowrap"
        :title="$t('Upload New')"
      >
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path>
        </svg>
      </button>

      <!-- Clear Button -->
      <button
        v-if="imageUrl"
        @click="clearImage"
        type="button"
        class="px-4 py-2.5 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 focus:ring-4 focus:outline-none focus:ring-red-300 dark:bg-red-600 dark:hover:bg-red-700 dark:focus:ring-red-900"
        :title="$t('Clear')"
      >
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
        </svg>
      </button>
    </div>

    <!-- Image Preview -->
    <div v-if="imageUrl" class="mt-2">
      <img
        :src="getImageUrl(imageUrl)"
        :alt="$t('Preview')"
        class="h-32 object-cover rounded-lg border border-gray-200 dark:border-gray-700"
        @error="handleImageError"
      />
    </div>

    <!-- Hidden File Input -->
    <input
      ref="fileInput"
      type="file"
      accept="image/*"
      class="hidden"
      @change="handleFileUpload"
    />

    <!-- Upload Progress -->
    <div v-if="uploading" class="mt-2">
      <div class="flex items-center gap-2">
        <div class="flex-1 bg-gray-200 rounded-full h-2 dark:bg-gray-700">
          <div class="bg-blue-600 h-2 rounded-full transition-all" :style="{ width: uploadProgress + '%' }"></div>
        </div>
        <span class="text-sm text-gray-600 dark:text-gray-400">{{ uploadProgress }}%</span>
      </div>
    </div>

    <!-- Gallery Picker Modal -->
    <GalleryPicker
      v-model="showGalleryPicker"
      :category="category"
      @select="handleGallerySelect"
    />
  </div>
</template>

<script>
import GalleryPicker from './GalleryPicker.vue';
import api from '@/services/api';
import { getImageUrl } from '@/utils/imageHelper';
import { useToast } from 'vue-toastification';

export default {
  name: 'ImageUploadField',
  components: {
    GalleryPicker
  },
  props: {
    modelValue: {
      type: String,
      default: ''
    },
    label: {
      type: String,
      default: ''
    },
    placeholder: {
      type: String,
      default: '/uploads/image.jpg'
    },
    required: {
      type: Boolean,
      default: false
    },
    category: {
      type: String,
      default: 'general'
    },
    inputId: {
      type: String,
      default: () => `image-field-${Math.random().toString(36).substr(2, 9)}`
    }
  },
  emits: ['update:modelValue'],
  setup() {
    const toast = useToast();
    return { toast };
  },
  data() {
    return {
      imageUrl: this.modelValue,
      showGalleryPicker: false,
      uploading: false,
      uploadProgress: 0
    };
  },
  watch: {
    modelValue(newVal) {
      this.imageUrl = newVal;
    }
  },
  methods: {
    handleInput() {
      this.$emit('update:modelValue', this.imageUrl);
    },

    handleGallerySelect(filePath) {
      this.imageUrl = filePath;
      this.$emit('update:modelValue', filePath);
    },

    triggerFileInput() {
      this.$refs.fileInput.click();
    },

    async handleFileUpload(event) {
      const file = event.target.files[0];
      if (!file) return;

      // Validate file size (5MB max)
      const maxSize = 5 * 1024 * 1024;
      if (file.size > maxSize) {
        this.toast.error(this.$t('File size exceeds 5MB limit'));
        return;
      }

      // Validate file type
      if (!file.type.startsWith('image/')) {
        this.toast.error(this.$t('Please select an image file'));
        return;
      }

      this.uploading = true;
      this.uploadProgress = 0;

      try {
        const metadata = {
          category: this.category
        };

        const response = await api.uploadGalleryImage(file, metadata);

        this.uploadProgress = 100;

        // Extract the file path from the response
        const uploadedFilePath = response.data.filePath || response.data.path;

        if (uploadedFilePath) {
          this.imageUrl = uploadedFilePath;
          this.$emit('update:modelValue', uploadedFilePath);
          this.toast.success(this.$t('Image uploaded successfully!'));
        }
      } catch (error) {
        console.error('Upload error:', error);
        this.toast.error(this.$t('Failed to upload image'));
      } finally {
        this.uploading = false;
        this.uploadProgress = 0;
        event.target.value = ''; // Reset file input
      }
    },

    clearImage() {
      this.imageUrl = '';
      this.$emit('update:modelValue', '');
    },

    handleImageError(event) {
      event.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="100" height="100"%3E%3Crect fill="%23ddd" width="100" height="100"/%3E%3Ctext fill="%23999" x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle"%3ENo Image%3C/text%3E%3C/svg%3E';
    },

    getImageUrl
  }
};
</script>

<style scoped>
/* Additional custom styles if needed */
</style>
