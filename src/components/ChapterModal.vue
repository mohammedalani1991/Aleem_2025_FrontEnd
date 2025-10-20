<template>
    <div class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div class="bg-white dark:bg-gray-800 p-6 rounded shadow-lg w-1/2 max-h-screen overflow-y-auto">
        <h2 class="text-xl font-bold mb-4 text-gray-900 dark:text-white">
          {{ isEditMode ? 'Edit Chapter' : 'Create New Chapter' }}
        </h2>
        <form @submit.prevent="saveChapter">
          <div class="relative z-0 w-full mb-5 group">
            <input v-model="formData.name" type="text" name="chapter_name" id="chapter_name"
              class="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:bg-transparent dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
              placeholder=" " required />
            <label for="chapter_name"
              class="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">الاسم</label>
            <span v-if="errors.name" class="text-red-500 text-sm">{{ errors.name }}</span>
          </div>
  
          <div class="relative z-0 w-full mb-5 group">
            <input v-model="formData.indx" type="number" name="chapter_index" id="chapter_index"
              class="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:bg-transparent dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
              placeholder=" " required />
            <label for="chapter_index"
              class="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">الترتيب</label>
            <span v-if="errors.indx" class="text-red-500 text-sm">{{ errors.indx }}</span>
          </div>
  
          <div class="relative z-0 w-full mb-5 group">
            <label for="course_id" class="block text-sm text-gray-500 dark:text-gray-400 mb-1">Select Course</label>
            <select v-model="formData.courseId" id="course_id" required
              class="block w-full py-2.5 px-0 text-sm text-gray-900 bg-transparent border-b-2 border-gray-300 appearance-none dark:text-white dark:bg-transparent dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer">
              <option value="" disabled>Select a course</option>
              <option class="text-gray-900" v-for="course in courses" :key="course.id" :value="course.id">
                {{ course.arName }}
              </option>
            </select>
            <span v-if="errors.courseId" class="text-red-500 text-sm">{{ errors.courseId }}</span>
          </div>
  
          <!-- Is Deleted Checkbox -->
          <div class="mb-4">
            <label class="block text-gray-700 dark:text-gray-300">محذوفة؟</label>
            <input v-model="formData.isDeleted" type="checkbox" class="mr-2 leading-tight rtl:ml-2 rtl:mr-0" />
            <span class="text-sm dark:text-gray-400">Check if deleted</span>
          </div>
  
          <!-- Is Hidden Checkbox -->
          <div class="mb-4">
            <label class="block text-gray-700 dark:text-gray-300">مخفية؟</label>
            <input v-model="formData.ishidden" type="checkbox" class="mr-2 leading-tight rtl:ml-2 rtl:mr-0" />
            <span class="text-sm dark:text-gray-400">Check if hidden</span>
          </div>
  
          <!-- Buttons -->
          <div class="flex justify-end">
            <button type="button" @click="closeModal"
              class="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800">{{ $t("Cancel") }}</button>
            <button type="submit"
              class="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800">{{
                isEditMode ? ''+$t("update") : ''+$t("Save") }}</button>
          </div>
        </form>
      </div>
    </div>
  </template>
  
  <script>
  import { defineComponent, reactive, watch, onMounted } from 'vue';
  import { validateForm } from '../validation/chapterValidation';
  import api from '@/services/api'; // Adjust the path based on your project structure
  
  export default defineComponent({
    props: {
      chapter: {
        type: Object,
        default: () => ({
          name: '',
          indx: 0,
          courseId: null,
          isDeleted: false,
          ishidden: false,
        }),
      },
      isEditMode: {
        type: Boolean,
        default: false,
      },
    },
    setup(props, { emit }) {
      const formData = reactive({
        name: props.chapter?.name || '',
        indx: props.chapter?.indx || 0,
        courseId: props.chapter?.courseId || null,
        isDeleted: props.chapter?.isDeleted || false,
        ishidden: props.chapter?.ishidden || false,
      });
      const errors = reactive({});
      const courses = reactive([]);
  
      onMounted(async () => {
        await fetchCourses();
      });
  
      const fetchCourses = async () => {
        try {
          const response = await api.getCourses();
          courses.push(...response.data);
        } catch (error) {
          // Error handling could be improved with toast notifications
        }
      };
  
      watch(
        () => [props.isEditMode, props.chapter],
        ([newIsEditMode, newChapter]) => {
          if (!newIsEditMode) {
            // Reset formData for create mode
            formData.name = '';
            formData.indx = 0;
            formData.courseId = null;
            formData.isDeleted = false;
            formData.ishidden = false;
          } else {
            // Set formData to edit the chapter
            formData.id = newChapter.id;
            formData.name = newChapter?.name || '';
            formData.indx = newChapter?.indx || 0;
            formData.courseId = newChapter?.courseId || null;
            formData.isDeleted = newChapter?.isDeleted || false;
            formData.ishidden = newChapter?.ishidden || false;
          }
        },
        { immediate: true }
      );
  
      const closeModal = () => {
        emit('close');
      };
  
      const saveChapter = () => {
        if (validateForm(formData, errors)) {
          emit('save', { ...formData });
          closeModal();
        }
      };
  
      return {
        formData,
        errors,
        courses,
        saveChapter,
        closeModal,
      };
    },
  });
  </script>
  