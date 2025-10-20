<template>
  <div class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
    <div class="bg-white dark:bg-gray-800 p-6 rounded shadow-lg w-3/4 md:w-2/3 max-h-[90vh] overflow-y-auto">
      <h2 class="text-xl font-bold mb-4 text-gray-900 dark:text-white">
        {{ isEditMode ? $t('Edit Testimonial') : $t('Create New Testimonial') }}
      </h2>
      <form @submit.prevent="onSubmit">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">

          <!-- Arabic Student Name -->
          <div class="mb-4">
            <label class="block text-gray-700 dark:text-gray-300 mb-2">{{ $t('Student Name (Arabic)') }}</label>
            <input
              v-model="formData.studentName"
              type="text"
              class="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              :placeholder="$t('Enter student name in Arabic')"
            />
            <span v-if="errors.studentName" class="text-red-500 text-sm">{{ errors.studentName }}</span>
          </div>

          <!-- English Student Name -->
          <div class="mb-4">
            <label class="block text-gray-700 dark:text-gray-300 mb-2">{{ $t('Student Name (English)') }}</label>
            <input
              v-model="formData.enStudentName"
              type="text"
              class="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              :placeholder="$t('Enter student name in English')"
            />
            <span v-if="errors.enStudentName" class="text-red-500 text-sm">{{ errors.enStudentName }}</span>
          </div>

          <!-- Arabic Course Name -->
          <div class="mb-4">
            <label class="block text-gray-700 dark:text-gray-300 mb-2">{{ $t('Course Name (Arabic)') }}</label>
            <input
              v-model="formData.courseName"
              type="text"
              class="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              :placeholder="$t('Enter course name in Arabic')"
            />
            <span v-if="errors.courseName" class="text-red-500 text-sm">{{ errors.courseName }}</span>
          </div>

          <!-- English Course Name -->
          <div class="mb-4">
            <label class="block text-gray-700 dark:text-gray-300 mb-2">{{ $t('Course Name (English)') }}</label>
            <input
              v-model="formData.enCourseName"
              type="text"
              class="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              :placeholder="$t('Enter course name in English')"
            />
            <span v-if="errors.enCourseName" class="text-red-500 text-sm">{{ errors.enCourseName }}</span>
          </div>

          <!-- Rating -->
          <div class="mb-4">
            <label class="block text-gray-700 dark:text-gray-300 mb-2">{{ $t('Rating') }}</label>
            <div class="flex items-center gap-4">
              <input
                v-model.number="formData.rating"
                type="number"
                min="1"
                max="5"
                class="w-20 p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              />
              <div class="flex">
                <svg
                  v-for="star in 5"
                  :key="star"
                  class="w-6 h-6"
                  :class="star <= formData.rating ? 'text-yellow-400' : 'text-gray-300 dark:text-gray-600'"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                </svg>
              </div>
            </div>
            <span v-if="errors.rating" class="text-red-500 text-sm">{{ errors.rating }}</span>
          </div>

          <!-- Student Image Upload -->
          <div class="mb-4">
            <label class="block text-gray-700 dark:text-gray-300 mb-2">{{ $t('Student Image') }}</label>

            <!-- Tab Selection -->
            <div class="mb-2 flex gap-2">
              <button
                type="button"
                @click="uploadMethod = 'file'"
                :class="uploadMethod === 'file' ? 'bg-blue-600 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'"
                class="px-4 py-2 rounded transition-colors"
              >
                {{ $t('Upload File') }}
              </button>
              <button
                type="button"
                @click="uploadMethod = 'url'"
                :class="uploadMethod === 'url' ? 'bg-blue-600 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'"
                class="px-4 py-2 rounded transition-colors"
              >
                {{ $t('Enter URL') }}
              </button>
            </div>

            <!-- File Upload -->
            <div v-if="uploadMethod === 'file'">
              <input
                type="file"
                @change="handleImageUpload"
                accept="image/*"
                class="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              />
              <p class="text-xs text-gray-500 dark:text-gray-400 mt-1">
                {{ $t('Select an image file to upload. Supported formats: JPG, PNG, GIF, WebP (Max 5MB)') }}
              </p>
            </div>

            <!-- URL Input -->
            <div v-if="uploadMethod === 'url'">
              <input
                v-model="formData.studentImage"
                type="url"
                class="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                :placeholder="$t('https://example.com/student.jpg')"
                @input="handleUrlInput"
              />
            </div>

            <!-- Preview -->
            <div v-if="imagePreview" class="mt-2">
              <img :src="imagePreview" alt="Student Preview" class="w-24 h-24 rounded-full object-cover border-2 dark:border-gray-600" />
            </div>

            <span v-if="errors.studentImage" class="text-red-500 text-sm">{{ errors.studentImage }}</span>
          </div>

          <!-- Arabic Review -->
          <div class="mb-4 col-span-2">
            <label class="block text-gray-700 dark:text-gray-300 mb-2">{{ $t('Review (Arabic)') }}</label>
            <textarea
              v-model="formData.review"
              rows="4"
              class="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              :placeholder="$t('Enter testimonial review in Arabic')"
            ></textarea>
            <span v-if="errors.review" class="text-red-500 text-sm">{{ errors.review }}</span>
          </div>

          <!-- English Review -->
          <div class="mb-4 col-span-2">
            <label class="block text-gray-700 dark:text-gray-300 mb-2">{{ $t('Review (English)') }}</label>
            <textarea
              v-model="formData.enReview"
              rows="4"
              class="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              :placeholder="$t('Enter testimonial review in English')"
            ></textarea>
            <span v-if="errors.enReview" class="text-red-500 text-sm">{{ errors.enReview }}</span>
          </div>

          <!-- Is Active -->
          <div class="mb-4 flex items-center col-span-2">
            <input
              v-model="formData.isActive"
              type="checkbox"
              id="isActive"
              class="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
            />
            <label for="isActive" class="ml-2 text-sm font-medium text-gray-700 dark:text-gray-300">
              {{ $t('Active') }}
            </label>
          </div>

        </div>

        <!-- Buttons -->
        <div class="flex justify-end mt-6 gap-2">
          <button
            type="button"
            @click="$emit('close')"
            class="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 transition-colors"
          >
            {{ $t('Cancel') }}
          </button>
          <button
            type="submit"
            class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
          >
            {{ $t('Save') }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
import { defineComponent, reactive, watch, ref } from 'vue';

export default defineComponent({
  name: 'TestimonialModal',
  props: {
    testimonial: {
      type: Object,
      default: () => ({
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
      }),
    },
    isEditMode: {
      type: Boolean,
      default: false,
    },
  },
  emits: ['save', 'close'],
  setup(props, { emit }) {
    const formData = reactive({ ...props.testimonial });
    const errors = reactive({});
    const imagePreview = ref(null);
    const uploadProgress = ref(0);
    const uploadMethod = ref('file'); // Default to file upload
    const selectedFile = ref(null); // Store the selected file

    // Watch for changes in testimonial prop
    watch(
      () => props.testimonial,
      (newTestimonial) => {
        Object.assign(formData, newTestimonial);
        if (props.isEditMode && newTestimonial.studentImage) {
          imagePreview.value = newTestimonial.studentImage;
        }
      },
      { immediate: true }
    );

    const handleUrlInput = () => {
      // Update preview when URL changes
      if (formData.studentImage && formData.studentImage.trim() !== '') {
        imagePreview.value = formData.studentImage;
        errors.studentImage = '';
      } else {
        imagePreview.value = null;
      }
    };

    const handleImageUpload = (event) => {
      const file = event.target.files[0];
      if (!file) return;

      // Validate file type
      const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
      if (!validTypes.includes(file.type)) {
        errors.studentImage = 'Invalid file type. Only images are allowed.';
        return;
      }

      // Validate file size (5MB)
      if (file.size > 5 * 1024 * 1024) {
        errors.studentImage = 'File size exceeds 5MB limit.';
        return;
      }

      // Clear any previous errors
      errors.studentImage = '';

      // Store the file for later upload
      selectedFile.value = file;

      // Create preview
      const reader = new FileReader();
      reader.onload = (e) => {
        imagePreview.value = e.target.result;
      };
      reader.readAsDataURL(file);
    };

    const validateForm = () => {
      const newErrors = {};

      if (!formData.studentName || formData.studentName.trim() === '') {
        newErrors.studentName = 'Arabic student name is required';
      }

      if (!formData.enStudentName || formData.enStudentName.trim() === '') {
        newErrors.enStudentName = 'English student name is required';
      }

      if (!formData.courseName || formData.courseName.trim() === '') {
        newErrors.courseName = 'Arabic course name is required';
      }

      if (!formData.enCourseName || formData.enCourseName.trim() === '') {
        newErrors.enCourseName = 'English course name is required';
      }

      if (!formData.review || formData.review.trim() === '') {
        newErrors.review = 'Arabic review is required';
      }

      if (!formData.enReview || formData.enReview.trim() === '') {
        newErrors.enReview = 'English review is required';
      }

      if (!formData.rating || formData.rating < 1 || formData.rating > 5) {
        newErrors.rating = 'Rating must be between 1 and 5';
      }

      // Image validation - either URL or file must be provided
      if (uploadMethod.value === 'url') {
        if (!formData.studentImage || formData.studentImage.trim() === '') {
          newErrors.studentImage = 'Student image URL is required';
        }
      } else if (uploadMethod.value === 'file') {
        if (!selectedFile.value && !formData.studentImage) {
          newErrors.studentImage = 'Please select a student image file';
        }
      }

      Object.assign(errors, newErrors);
      return Object.keys(newErrors).length === 0;
    };

    const onSubmit = () => {
      // Clear previous errors
      Object.keys(errors).forEach(key => delete errors[key]);

      if (validateForm()) {
        // Emit both the testimonial data and the file (if selected)
        emit('save', {
          testimonialData: { ...formData },
          file: selectedFile.value
        });
      }
    };

    return {
      formData,
      errors,
      imagePreview,
      uploadProgress,
      uploadMethod,
      selectedFile,
      handleImageUpload,
      handleUrlInput,
      onSubmit
    };
  },
});
</script>
