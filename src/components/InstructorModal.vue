<template>
    <div class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div class="bg-white dark:bg-gray-800 p-6 rounded shadow-lg w-1/2 max-h-screen overflow-y-auto">
        <h2 class="text-xl font-bold mb-4 text-gray-900 dark:text-white">
          {{ isEditMode ? 'Edit Instructor' : 'Create New Instructor' }}
        </h2>
        <form @submit.prevent="saveInstructor">
          <!-- Index -->
          <div class="relative z-0 w-full mb-5 group">
            <input v-model="formData.indx" type="number" name="instructor_indx" id="instructor_indx"
              class="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:bg-transparent dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
              placeholder=" " required />
            <label for="instructor_indx"
              class="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">الترتيب</label>
            <span v-if="errors.indx" class="text-red-500 text-sm">{{ errors.indx }}</span>
          </div>
  
          <!-- Course ID -->
          <div class="relative z-0 w-full mb-5 group">
            <input v-model="formData.courseId" type="number" name="course_id" id="course_id"
              class="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:bg-transparent dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
              placeholder=" " required />
            <label for="course_id"
              class="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">الدورة</label>
            <span v-if="errors.courseId" class="text-red-500 text-sm">{{ errors.courseId }}</span>
          </div>
  
          <!-- Description -->
          <div class="relative z-0 w-full mb-5 group">
            <textarea v-model="formData.description" name="instructor_description" id="instructor_description"
              class="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:bg-transparent dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
              placeholder=" " required></textarea>
            <label for="instructor_description"
              class="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">نبذة عن المحاضر</label>
            <span v-if="errors.description" class="text-red-500 text-sm">{{ errors.description }}</span>
          </div>
  
          <!-- Application User ID -->
          <div class="relative z-0 w-full mb-5 group">
            <input v-model="formData.applicationUserId" type="text" name="application_user_id" id="application_user_id"
              class="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none dark:text-white dark:bg-transparent dark:border-gray-600 dark:focus:border-blue-500 focus:outline-none focus:ring-0 focus:border-blue-600 peer"
              placeholder=" " />
            <label for="application_user_id"
              class="peer-focus:font-medium absolute text-sm text-gray-500 dark:text-gray-400 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-blue-600 peer-focus:dark:text-blue-500 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">المحاضر</label>
            <span v-if="errors.applicationUserId" class="text-red-500 text-sm">{{ errors.applicationUserId }}</span>
          </div>
  
          <!-- Buttons -->
          <div class="flex justify-end">
            <button type="button" @click="closeModal"
              class="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800">Cancel</button>
            <button type="submit"
              class="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800">{{ isEditMode ? 'Update' : 'Save' }}</button>
          </div>
        </form>
      </div>
    </div>
  </template>
  
  <script>
  import { defineComponent, reactive, watch } from 'vue';
  import { validateForm } from '../validation/instructorValidation'; // You'll need to create instructorValidation.js
  
  export default defineComponent({
    props: {
      instructor: {
        type: Object,
        default: () => ({
          indx: '',
          courseId: '',
          description: '',
          applicationUserId: ''
        }),
      },
      isEditMode: {
        type: Boolean,
        default: false,
      },
    },
    setup(props, { emit }) {
      const formData = reactive({
        indx: props.instructor?.indx || '',
        courseId: props.instructor?.courseId || '',
        description: props.instructor?.description || '',
        applicationUserId: props.instructor?.applicationUserId || ''
      });
      const errors = reactive({});
  
      watch(
        () => [props.isEditMode, props.instructor],
        ([newIsEditMode, newInstructor]) => {
          if (!newIsEditMode) {
            formData.indx = '';
            formData.courseId = '';
            formData.description = '';
            formData.applicationUserId = '';
          } else {
            formData.id = newInstructor.id;
            formData.indx = newInstructor?.indx || '';
            formData.courseId = newInstructor?.courseId || '';
            formData.description = newInstructor?.description || '';
            formData.applicationUserId = newInstructor?.applicationUserId || '';
          }
        },
        { immediate: true }
      );
  
      const closeModal = () => {
        emit('close');
      };
  
      const saveInstructor = () => {
        if (validateForm(formData, errors)) {
          emit('save', { ...formData });
          closeModal();
        }
      };
  
      return {
        formData,
        errors,
        saveInstructor,
        closeModal,
      };
    },
  });
  </script>
  