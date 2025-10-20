<template>
  <div class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
    <div class="bg-white dark:bg-gray-800 p-6 rounded shadow-lg w-3/4 md:w-1/2 max-h-[90vh] overflow-y-auto">
      <h2 class="text-xl font-bold mb-4 text-gray-900 dark:text-white">
        {{ isEditMode ? $t('Edit Partner') : $t('Create New Partner') }}
      </h2>
      <form @submit.prevent="onSubmit">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">

          <!-- Arabic Name -->
          <div class="mb-4">
            <label class="block text-gray-700 dark:text-gray-300 mb-2">{{ $t('Arabic Name') }}</label>
            <input
              v-model="formData.name"
              type="text"
              class="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              :placeholder="$t('Enter partner name in Arabic')"
            />
            <span v-if="errors.name" class="text-red-500 text-sm">{{ errors.name }}</span>
          </div>

          <!-- English Name -->
          <div class="mb-4">
            <label class="block text-gray-700 dark:text-gray-300 mb-2">{{ $t('English Name') }}</label>
            <input
              v-model="formData.enName"
              type="text"
              class="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              :placeholder="$t('Enter partner name in English')"
            />
            <span v-if="errors.enName" class="text-red-500 text-sm">{{ errors.enName }}</span>
          </div>

          <!-- Arabic Description -->
          <div class="mb-4 col-span-2">
            <label class="block text-gray-700 dark:text-gray-300 mb-2">{{ $t('Arabic Description') }}</label>
            <textarea
              v-model="formData.description"
              rows="3"
              class="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              :placeholder="$t('Enter description in Arabic')"
            ></textarea>
            <span v-if="errors.description" class="text-red-500 text-sm">{{ errors.description }}</span>
          </div>

          <!-- English Description -->
          <div class="mb-4 col-span-2">
            <label class="block text-gray-700 dark:text-gray-300 mb-2">{{ $t('English Description') }}</label>
            <textarea
              v-model="formData.enDescription"
              rows="3"
              class="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              :placeholder="$t('Enter description in English')"
            ></textarea>
            <span v-if="errors.enDescription" class="text-red-500 text-sm">{{ errors.enDescription }}</span>
          </div>

          <!-- Logo URL -->
          <div class="mb-4 col-span-2">
            <label class="block text-gray-700 dark:text-gray-300 mb-2">{{ $t('Logo URL') }}</label>
            <input
              v-model="formData.logoUrl"
              type="url"
              class="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              :placeholder="$t('https://example.com/logo.png')"
              @input="handleUrlInput"
            />
            <p class="text-xs text-gray-500 dark:text-gray-400 mt-1">
              {{ $t('Enter the full URL of the logo image') }}
            </p>

            <!-- Preview -->
            <div v-if="logoPreview" class="mt-2">
              <img :src="logoPreview" alt="Logo Preview" class="max-w-xs max-h-32 rounded border dark:border-gray-600" />
            </div>

            <!-- Upload Progress -->
            <div v-if="uploadProgress > 0 && uploadProgress < 100" class="mt-2">
              <div class="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700">
                <div class="bg-blue-600 h-2.5 rounded-full" :style="{ width: uploadProgress + '%' }"></div>
              </div>
              <span class="text-sm text-gray-600 dark:text-gray-400">{{ uploadProgress }}%</span>
            </div>

            <span v-if="errors.logoUrl" class="text-red-500 text-sm">{{ errors.logoUrl }}</span>
          </div>

          <!-- Website URL -->
          <div class="mb-4">
            <label class="block text-gray-700 dark:text-gray-300 mb-2">{{ $t('Website URL') }}</label>
            <input
              v-model="formData.websiteUrl"
              type="url"
              class="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              :placeholder="$t('https://example.com')"
            />
            <span v-if="errors.websiteUrl" class="text-red-500 text-sm">{{ errors.websiteUrl }}</span>
          </div>

          <!-- Display Order -->
          <div class="mb-4">
            <label class="block text-gray-700 dark:text-gray-300 mb-2">{{ $t('Display Order') }}</label>
            <input
              v-model.number="formData.displayOrder"
              type="number"
              class="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              min="0"
            />
            <span v-if="errors.displayOrder" class="text-red-500 text-sm">{{ errors.displayOrder }}</span>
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
  name: 'PartnerModal',
  props: {
    partner: {
      type: Object,
      default: () => ({
        id: 0,
        name: '',
        enName: '',
        logoUrl: '',
        websiteUrl: '',
        description: '',
        enDescription: '',
        isActive: true,
        displayOrder: 0
      }),
    },
    isEditMode: {
      type: Boolean,
      default: false,
    },
  },
  emits: ['save', 'close'],
  setup(props, { emit }) {
    const formData = reactive({ ...props.partner });
    const errors = reactive({});
    const logoPreview = ref(null);
    const uploadProgress = ref(0);
    const uploadMethod = ref('url'); // Default to URL input
    const selectedFile = ref(null); // Store the selected file

    // Watch for changes in partner prop
    watch(
      () => props.partner,
      (newPartner) => {
        Object.assign(formData, newPartner);
        if (props.isEditMode && newPartner.logoUrl) {
          logoPreview.value = newPartner.logoUrl;
        }
      },
      { immediate: true }
    );

    const handleUrlInput = () => {
      // Update preview when URL changes
      if (formData.logoUrl && formData.logoUrl.trim() !== '') {
        logoPreview.value = formData.logoUrl;
        errors.logoUrl = '';
      } else {
        logoPreview.value = null;
      }
    };

    const handleLogoUpload = (event) => {
      const file = event.target.files[0];
      if (!file) return;

      // Validate file type
      const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp', 'image/svg+xml'];
      if (!validTypes.includes(file.type)) {
        errors.logoUrl = 'Invalid file type. Only images are allowed.';
        return;
      }

      // Validate file size (5MB)
      if (file.size > 5 * 1024 * 1024) {
        errors.logoUrl = 'File size exceeds 5MB limit.';
        return;
      }

      // Clear any previous errors
      errors.logoUrl = '';

      // Store the file for later upload
      selectedFile.value = file;

      // Create preview
      const reader = new FileReader();
      reader.onload = (e) => {
        logoPreview.value = e.target.result;
      };
      reader.readAsDataURL(file);
    };

    const validateForm = () => {
      const newErrors = {};

      if (!formData.name || formData.name.trim() === '') {
        newErrors.name = 'Arabic name is required';
      }

      if (!formData.enName || formData.enName.trim() === '') {
        newErrors.enName = 'English name is required';
      }

      // Logo URL validation
      if (!formData.logoUrl || formData.logoUrl.trim() === '') {
        newErrors.logoUrl = 'Logo URL is required';
      }

      Object.assign(errors, newErrors);
      return Object.keys(newErrors).length === 0;
    };

    const onSubmit = () => {
      // Clear previous errors
      Object.keys(errors).forEach(key => delete errors[key]);

      if (validateForm()) {
        // Emit only the partner data (no file upload)
        emit('save', { ...formData });
      }
    };

    return {
      formData,
      errors,
      logoPreview,
      uploadProgress,
      uploadMethod,
      selectedFile,
      handleLogoUpload,
      handleUrlInput,
      onSubmit
    };
  },
});
</script>
