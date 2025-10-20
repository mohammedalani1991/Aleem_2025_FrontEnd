<template>
  <div class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
    <div class="bg-white dark:bg-gray-800 p-6 rounded shadow-lg w-1/2 max-h-screen overflow-y-auto">
      <h2 class="text-xl font-bold mb-4 text-gray-900 dark:text-white">
        {{ isEditMode ? 'Edit Content' : 'Create New Content' }}
      </h2>
      <form @submit.prevent="saveContent">
        <!-- Title -->
        <div class="relative z-0 w-full mb-5 group">
          <input v-model="formData.title" type="text" name="title" id="title"
            class="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:bg-transparent dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
            placeholder=" " required />
          <label for="title"
            class="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">العنوان</label>
          <span v-if="errors.title" class="text-red-500 text-sm">{{ errors.title }}</span>
        </div>

        <!-- Description -->
        <div class="relative z-0 w-full mb-5 group">
          <input v-model="formData.description" type="text" name="description" id="description"
            class="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:bg-transparent dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
            placeholder=" " required />
          <label for="description"
            class="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">وصف
            المحتوى</label>
          <span v-if="errors.description" class="text-red-500 text-sm">{{ errors.description }}</span>
        </div>

        <!-- Index -->
        <div class="relative z-0 w-full mb-5 group">
          <input v-model="formData.indx" type="number" name="indx" id="indx"
            class="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:bg-transparent dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
            placeholder=" " required />
          <label for="indx"
            class="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">الترتيب</label>
          <span v-if="errors.indx" class="text-red-500 text-sm">{{ errors.indx }}</span>
        </div>

        <!-- Course Chapter ID -->
        <!-- <div class="relative z-0 w-full mb-5 group">
          <input v-model="formData.courseChapterId" type="text" name="courseChapterId" id="courseChapterId"
            class="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:bg-transparent dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
            placeholder=" " required />
          <label for="courseChapterId"
            class="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">رقم القسم</label>
          <span v-if="errors.courseChapterId" class="text-red-500 text-sm">{{ errors.courseChapterId }}</span>
        </div> -->
        <div class="mb-4">
          <label class="block text-gray-700">القسم</label>
          <select v-model="formData.courseChapterId" class="w-full p-2 border rounded">

            <option v-for="chapter in formData.localChapters" :key="chapter.id" :value="chapter.id">
              {{ chapter.name }}
            </option>
          </select>
          <span v-if="errors.courseChapterId" class="text-red-500 text-sm">{{ errors.courseChapterId }}</span>
        </div>
        <!-- Content Type -->
        <div class="relative z-0 w-full mb-5 group">
          <select v-model="formData.contentType" name="contentType" id="contentType"
            class="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:bg-transparent dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
            required>
            <option v-for="type in formData.localContentTypes" :key="type.value" :value="type.value">
              {{ type.name }}
            </option>
          </select>
          <label for="contentType"
            class="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">نوع
            المحتوى</label>
          <span v-if="errors.contentType" class="text-red-500 text-sm">{{ errors.contentType }}</span>
        </div>

        <!-- File Path - Conditional Rendering -->
        <div v-if="formData.contentType == 2" class="mb-5">
          <label class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">ملف المحتوى / Content File</label>

          <!-- File Preview -->
          <div v-if="filePreview.value || formData.filePath" class="mb-3">
            <div v-if="filePreview.value && filePreview.value.startsWith('data:image')" class="mb-2">
              <img :src="filePreview.value" alt="File preview" class="h-32 w-32 object-cover rounded-lg border-2 border-gray-300 dark:border-gray-600" />
            </div>
            <div v-else class="mb-2 p-3 bg-gray-100 dark:bg-gray-700 rounded-lg">
              <p class="text-sm text-gray-700 dark:text-gray-300">
                {{ formData.filePath ? formData.filePath.split('/').pop() : 'File selected' }}
              </p>
            </div>
            <button
              type="button"
              @click="removeFile"
              class="text-sm text-red-600 hover:text-red-700 dark:text-red-500"
            >
              Remove File
            </button>
          </div>

          <!-- File Input -->
          <input
            type="file"
            @change="handleFileUpload"
            accept=".mp4,.avi,.mov,.wmv,.flv,.mkv,.webm,.pdf,.docx,.pptx,.xlsx,.zip,.rar,.txt"
            class="block w-full text-sm text-gray-900 border border-gray-300 rounded-lg cursor-pointer bg-gray-50 dark:text-gray-400 focus:outline-none dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400"
          />
          <p class="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Video (MP4, AVI, MOV), Documents (PDF, DOCX, PPTX), Archives (ZIP, RAR) (MAX. 100MB)
          </p>

          <!-- Upload Progress -->
          <div v-if="fileUploadProgress.value > 0 && fileUploadProgress.value < 100" class="mt-2">
            <div class="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700">
              <div class="bg-blue-600 h-2.5 rounded-full" :style="{ width: fileUploadProgress.value + '%' }"></div>
            </div>
            <p class="text-sm text-gray-600 dark:text-gray-400 mt-1">Uploading... {{ fileUploadProgress.value }}%</p>
          </div>

          <span v-if="errors.filePath" class="text-red-500 text-sm">{{ errors.filePath }}</span>
        </div>

        <!-- URL/Path Input for other content types -->
        <div v-else class="relative z-0 w-full mb-5 group">
          <input v-model="formData.filePath" type="text" name="filePath" id="filePath"
            class="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:bg-transparent dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
            placeholder=" " />
          <label for="filePath"
            class="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">مسار
            الملف (URL or Video ID)</label>
          <span v-if="errors.filePath" class="text-red-500 text-sm">{{ errors.filePath }}</span>
        </div>

        <!-- Duration -->
        <div class="relative z-0 w-full mb-5 group">
          <input v-model="formData.duration" type="text" name="duration" id="duration"
            class="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:bg-transparent dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
            placeholder=" " />
          <label for="duration"
            class="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">المدة
            بالدقائق</label>
          <span v-if="errors.duration" class="text-red-500 text-sm">{{ errors.duration }}</span>
        </div>

        <div class="flex space-x-4 rtl:space-x-reverse mb-4">

          <!-- Is Free -->
          <div class="mb-4">
            <label class="block text-gray-700 dark:text-gray-300">مجاني</label>
            <input v-model="formData.isFree" type="checkbox" class="mr-2 leading-tight rtl:ml-2 rtl:mr-0" />
          </div>

          <!-- Is Downloadable -->
          <div class="mb-4">
            <label class="block text-gray-700 dark:text-gray-300">متاح للتنزيل</label>
            <input v-model="formData.isDownloadable" type="checkbox" class="mr-2 leading-tight rtl:ml-2 rtl:mr-0" />
          </div>

          <!-- Is Deleted -->
          <div class="mb-4">
            <label class="block text-gray-700 dark:text-gray-300">محذوفة</label>
            <input v-model="formData.isDeleted" type="checkbox" class="mr-2 leading-tight rtl:ml-2 rtl:mr-0" />
          </div>

          <!-- Is Hidden -->
          <div class="mb-4">
            <label class="block text-gray-700 dark:text-gray-300">مخفية</label>
            <input v-model="formData.ishidden" type="checkbox" class="mr-2 leading-tight rtl:ml-2 rtl:mr-0" />
          </div>

          <!-- Is Reported -->
          <div class="mb-4">
            <label class="block text-gray-700 dark:text-gray-300">مبلغ عنه</label>
            <input v-model="formData.isReported" type="checkbox" class="mr-2 leading-tight rtl:ml-2 rtl:mr-0" />
          </div>
        </div>

        <div class="flex justify-between">
          <button type="submit" class="py-2 px-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700">
            {{ isEditMode ? $t('Update') : $t('Save') }}
          </button>

          <button type="button" @click="cancelForm"
            class="py-2 px-4 bg-gray-500 text-white font-semibold rounded-lg hover:bg-gray-600">
            {{ $t("Cancel") }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
import { defineComponent, reactive, watch } from 'vue';
import { validateForm } from '../validation/contentValidation';
import api from "../services/api"
export default defineComponent({
  props: {
    content: {
      type: Object,
      default: () => ({
        title: '',
        description: '',
        indx: 0,
        filePath: '',
        duration: '',
        isFree: false,
        courseChapterId: null,
        isDownloadable: false,
        isDeleted: false,
        ishidden: false,
        isReported: false
      }),
    },
    isEditMode: {
      type: Boolean,
      default: false,
    },
  },
  created() {
    this.fetchContentTypes();
    this.fetchCategories();
  },
  methods: {
    async fetchContentTypes() {
      try {
        const response = await api.getContentTypes();
        this.formData.localContentTypes = response.data;
      } catch (error) {
        // Error handling could be improved with toast notifications
      }
    },
    async fetchCategories() {
      try {
        const response = await api.getChapters();
        this.formData.localChapters = response.data;
      } catch (error) {
        // Error handling could be improved with toast notifications
      }
    },
    cancelForm() {
      this.$emit('close'); // Emit an event to close the modal
    },

  },
  setup(props, { emit }) {
    const formData = reactive({
      id: props.content?.id || '',
      title: props.content?.title || '',
      description: props.content?.description || '',
      indx: props.content?.indx || 0,
      filePath: props.content?.filePath || '',
      contentType: props.content?.contentType || '',
      courseChapterId: props.content?.courseChapterId || null,
      duration: props.content?.duration || '',
      isFree: props.content?.isFree || false,
      isDownloadable: props.content?.isDownloadable || false,
      isDeleted: props.content?.isDeleted || false,
      ishidden: props.content?.ishidden || false,
      isReported: props.content?.isReported || false,

    });
    const errors = reactive({});
    const selectedFile = reactive({ value: null });
    const filePreview = reactive({ value: null });
    const fileUploadProgress = reactive({ value: 0 });

    watch(
      () => [props.isEditMode, props.content],
      (newValues) => {
        const [isEditMode, content] = newValues;
        if (isEditMode && content) {
          Object.assign(formData, content);
        }
      },
      { deep: true }
    );

    const handleFileUpload = async (event) => {
      const file = event.target.files[0];
      if (!file) return;

      // Validate file type
      const allowedExtensions = ['.mp4', '.avi', '.mov', '.wmv', '.flv', '.mkv', '.webm', '.pdf', '.docx', '.pptx', '.xlsx', '.zip', '.rar', '.txt'];
      const fileExtension = file.name.substring(file.name.lastIndexOf('.')).toLowerCase();

      if (!allowedExtensions.includes(fileExtension)) {
        errors.filePath = `Invalid file type. Allowed types: ${allowedExtensions.join(', ')}`;
        event.target.value = '';
        return;
      }

      // Validate file size (max 100MB)
      if (file.size > 100 * 1024 * 1024) {
        errors.filePath = 'File size exceeds 100MB limit.';
        event.target.value = '';
        return;
      }

      // Clear any previous errors
      errors.filePath = '';

      // Store the file
      selectedFile.value = file;

      // Create preview for images only
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (e) => {
          filePreview.value = e.target.result;
        };
        reader.readAsDataURL(file);
      } else {
        filePreview.value = null;
      }

      // Upload the file immediately
      try {
        fileUploadProgress.value = 50;
        const response = await api.uploadContentFile(file);
        formData.filePath = response.data.url;
        fileUploadProgress.value = 100;

        // Reset progress after a short delay
        setTimeout(() => {
          fileUploadProgress.value = 0;
        }, 1000);
      } catch (error) {
        console.error('Error uploading file:', error);
        errors.filePath = error.response?.data?.error || 'Error uploading file. Please try again.';
        selectedFile.value = null;
        filePreview.value = null;
        fileUploadProgress.value = 0;
        event.target.value = '';
      }
    };

    const removeFile = () => {
      selectedFile.value = null;
      filePreview.value = null;
      formData.filePath = '';

      // Reset file input
      const fileInput = document.querySelector('input[type="file"]');
      if (fileInput) {
        fileInput.value = '';
      }
    };

    const saveContent = () => {
      // Validate formData using validateForm function
      const validationErrors = validateForm(formData);

      // Clear existing errors before setting new ones
      Object.keys(errors).forEach(key => delete errors[key]);

      // If there are validation errors, assign them to the errors object
      if (Object.keys(validationErrors).length > 0) {
        Object.assign(errors, validationErrors);
      } else {
        // If no errors, emit the save event with formData and file
        emit('save', {
          contentData: { ...formData },
          file: selectedFile.value
        });
        closeModal();
      }
    };

    const closeModal = () => {
      emit('close');
    };

    return {
      formData,
      errors,
      selectedFile,
      filePreview,
      fileUploadProgress,
      handleFileUpload,
      removeFile,
      saveContent,
      closeModal,
    };
  },
});
</script>

<style scoped>
/* You can add scoped CSS here */
</style>
