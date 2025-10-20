<template>
  <div class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
    <div class="bg-white dark:bg-gray-800 p-6 rounded shadow-lg w-1/2 max-h-screen overflow-y-auto">
      <h2 class="text-xl font-bold mb-4 text-gray-900 dark:text-white">
        {{ isEditMode ? 'Edit Category' : 'Create New Category' }}
      </h2>
      <form @submit.prevent="saveCategory">
        <!-- Arabic Name -->
        <div class="relative z-0 w-full mb-5 group">
          <input v-model="formData.name" type="text" name="category_name" id="category_name"
            class="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:bg-transparent dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
            placeholder=" " required />
          <label for="category_name"
            class="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">الاسم العربي / Arabic Name</label>
          <span v-if="errors.name" class="text-red-500 text-sm">{{ errors.name }}</span>
        </div>

        <!-- English Name -->
        <div class="relative z-0 w-full mb-5 group">
          <input v-model="formData.enName" type="text" name="category_enname" id="category_enname"
            class="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:bg-transparent dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
            placeholder=" " required />
          <label for="category_enname"
            class="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">الاسم الإنجليزي / English Name</label>
          <span v-if="errors.enName" class="text-red-500 text-sm">{{ errors.enName }}</span>
        </div>

        <!-- Image Upload -->
        <div class="mb-5">
          <label class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">صورة القسم / Category Image</label>

          <!-- Image Preview -->
          <div v-if="imagePreview || formData.image" class="mb-3">
            <img :src="imagePreview || formData.image" alt="Category preview" class="h-32 w-32 object-cover rounded-lg border-2 border-gray-300 dark:border-gray-600" />
            <button
              type="button"
              @click="removeImage"
              class="mt-2 text-sm text-red-600 hover:text-red-700 dark:text-red-500"
            >
              Remove Image
            </button>
          </div>

          <!-- File Input -->
          <input
            type="file"
            @change="handleFileChange"
            accept="image/jpeg,image/jpg,image/png,image/gif,image/webp"
            class="block w-full text-sm text-gray-900 border border-gray-300 rounded-lg cursor-pointer bg-gray-50 dark:text-gray-400 focus:outline-none dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400"
            :required="!isEditMode && !formData.image"
          />
          <p class="mt-1 text-sm text-gray-500 dark:text-gray-400">PNG, JPG, JPEG, GIF or WEBP (MAX. 5MB)</p>
          <span v-if="errors.image" class="text-red-500 text-sm">{{ errors.image }}</span>
        </div>

        <!-- Is Active Checkbox -->
        <div class="mb-4">
          <label class="block text-gray-700 dark:text-gray-300">Is Active?</label>
          <input v-model="formData.isActive" type="checkbox" class="mr-2 leading-tight rtl:ml-2 rtl:mr-0" />
          <span class="text-sm dark:text-gray-400">Check if active</span>
        </div>

        <!-- Buttons -->
        <div class="flex justify-end">
          <button type="button" @click="closeModal"
            class="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800">Cancel</button>
          <button type="submit"
            class="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800">{{
              isEditMode ? 'Update' : 'Save' }}</button>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
import { defineComponent, reactive, ref, watch } from 'vue';

export default defineComponent({
  props: {
    category: {
      type: Object,
      default: () => ({
        name: '',
        enName: '',
        image: '',
        isActive: false,
      }),
    },
    isEditMode: {
      type: Boolean,
      default: false,
    },
  },
  setup(props, { emit }) {
    const formData = reactive({
      name: props.category?.name || '',
      enName: props.category?.enName || '',
      image: props.category?.image || '',
      isActive: props.category?.isActive || false,
    });
    const errors = reactive({});
    const selectedFile = ref(null);
    const imagePreview = ref(null);

    watch(
      () => [props.isEditMode, props.category],
      ([newIsEditMode, newCategory]) => {
        // Clear file selection when modal opens/closes
        selectedFile.value = null;
        imagePreview.value = null;

        if (!newIsEditMode) {
          // Reset formData for create mode
          formData.name = '';
          formData.enName = '';
          formData.image = '';
          formData.isActive = false;
        } else {
          // Set formData to edit the category
          formData.id = newCategory.id;
          formData.name = newCategory?.name || '';
          formData.enName = newCategory?.enName || '';
          formData.image = newCategory?.image || '';
          formData.isActive = newCategory?.isActive || false;
        }
      },
      { immediate: true }
    );

    const handleFileChange = (event) => {
      const file = event.target.files[0];
      if (!file) return;

      // Validate file type
      const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
      if (!allowedTypes.includes(file.type)) {
        errors.image = 'Invalid file type. Only JPG, PNG, GIF, and WEBP are allowed.';
        event.target.value = '';
        return;
      }

      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        errors.image = 'File size exceeds 5MB limit.';
        event.target.value = '';
        return;
      }

      // Clear any previous errors
      errors.image = '';

      // Store the file
      selectedFile.value = file;

      // Create preview
      const reader = new FileReader();
      reader.onload = (e) => {
        imagePreview.value = e.target.result;
      };
      reader.readAsDataURL(file);
    };

    const removeImage = () => {
      selectedFile.value = null;
      imagePreview.value = null;
      formData.image = '';

      // Reset file input
      const fileInput = document.querySelector('input[type="file"]');
      if (fileInput) {
        fileInput.value = '';
      }
    };

    const closeModal = () => {
      emit('close');
    };

    const saveCategory = () => {
      const nameWithoutHtml = formData.name.replace(/<\/?[^>]+>/gi, '').trim();
      const enNameWithoutHtml = formData.enName.replace(/<\/?[^>]+>/gi, '').trim();

      // Validate form (image validation adjusted for file upload)
      if (!nameWithoutHtml) {
        errors.name = 'Arabic name is required';
        return;
      }

      if (!enNameWithoutHtml) {
        errors.enName = 'English name is required';
        return;
      }

      // Check if image is required (for create mode)
      if (!props.isEditMode && !selectedFile.value && !formData.image) {
        errors.image = 'Image is required';
        return;
      }

      // Emit save event with both formData and file
      emit('save', {
        categoryData: { ...formData, name: nameWithoutHtml, enName: enNameWithoutHtml },
        file: selectedFile.value
      });
      closeModal();
    };

    return {
      formData,
      errors,
      selectedFile,
      imagePreview,
      saveCategory,
      closeModal,
      handleFileChange,
      removeImage,
    };
  },
});
</script>
