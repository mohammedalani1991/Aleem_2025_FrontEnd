<template>
  <div class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
    <div class="bg-white p-6 rounded shadow-lg w-3/4 max-h-[90vh] overflow-y-auto">
      <h2 class="text-xl font-bold mb-2">
        {{ isEditMode ? 'Edit Course' : 'Create New Course' }}

      </h2>
      <form @submit.prevent="onSubmit">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-1">
          <!-- arName -->
          <div class="mb-2">
            <label class="block text-gray-700">إسم الدورة  باللغة العربية</label>
            <input 
              v-model="formData.arName" 
              type="text" 
              class="w-full p-2 border rounded"

            />
            <span v-if="errors.arName" class="text-red-500 text-sm">{{ errors.arName }}</span>
          </div>


          <!-- enName -->
          <div class="mb-2">
            <label class="block text-gray-700">إسم الدورة  باللغة الإنكليزية</label>
            <input 
              v-model="formData.enName" 
              type="text" 
              class="w-full p-2 border rounded"

            />
            <span v-if="errors.enName" class="text-red-500 text-sm">{{ errors.enName }}</span>
          </div>


          <!-- courseCategoryId -->
          <div class="mb-2">
            <label class="block text-gray-700">القسم</label>
            <select 
              v-model="formData.courseCategoryId" 
              class="w-full p-2 border rounded"
            >
            
            <option v-for="category in formData.localCategories" :key="category.id" :value="category.id">
                {{ category.name }}
              </option>
            </select>
            <span v-if="errors.courseCategoryId" class="text-red-500 text-sm">{{ errors.courseCategoryId }}</span>
          </div>
          <!-- applicationUserId -->
          <div class="mb-2">
            <label class="block text-gray-700">أضيفت بواسطة</label>
            <input 
              v-model="formData.applicationUserId" 
              type="text" 
              class="w-full p-2 border rounded" 
            />
            <span v-if="errors.applicationUserId" class="text-red-500 text-sm">{{ errors.applicationUserId }}</span>
          </div>
          <!-- startingDate -->
          <div class="mb-2">
            <label class="block text-gray-700">تاريخ البدء</label>
            <input 
              v-model="formData.startingDate" 
              type="date" 
              class="w-full p-2 border rounded"

            />
            <span v-if="errors.startingDate" class="text-red-500 text-sm">{{ errors.startingDate }}</span>
          </div>

          <!-- dateOfRecord (conditional) -->
          <div v-if="isEditMode" class="mb-2">
            <label class="block text-gray-700">تاريخ الانشاء</label>
            <input 
              v-model="formData.dateOfRecord" 
              type="date" 
              class="w-full p-2 border rounded" 
            />
            <span v-if="errors.dateOfRecord" class="text-red-500 text-sm">{{ errors.dateOfRecord }}</span>
          </div>

          <!-- endingDate -->
          <div class="mb-2">
            <label class="block text-gray-700">تاريخ الإنتهاء</label>
            <input 
              v-model="formData.endingDate" 
              type="date" 
              class="w-full p-2 border rounded"

            />
            <span v-if="errors.endingDate" class="text-red-500 text-sm">{{ errors.endingDate }}</span>
          </div>

          <!-- lastUpdate (conditional) -->
          <div v-if="isEditMode" class="mb-2">
            <label class="block text-gray-700">اخر تحديث</label>
            <input 
              v-model="formData.lastUpdate" 
              type="date" 
              class="w-full p-2 border rounded" 

            />
            <span v-if="errors.lastUpdate" class="text-red-500 text-sm">{{ errors.lastUpdate }}</span>
          </div>

          <!-- totalMinutes -->
          <div class="mb-2">
            <label class="block text-gray-700">عدد الدقائق المطلوبة</label>
            <input 
              v-model="formData.totalMinutes" 
              type="number" 
              class="w-full p-2 border rounded" 

            />
            <span v-if="errors.totalMinutes" class="text-red-500 text-sm">{{ errors.totalMinutes }}</span>
          </div>

          <!-- image -->
          <div class="mb-2">
            <label class="block text-gray-700">صورة</label>
            <input
              type="file"
              @change="handleImageUpload"
              accept="image/*"
              class="w-full p-2 border rounded"
            />
            <div v-if="imagePreview" class="mt-2">
              <img :src="imagePreview" alt="Preview" class="max-w-xs max-h-32 rounded" />
            </div>
            <div v-if="uploadProgress > 0 && uploadProgress < 100" class="mt-2">
              <div class="w-full bg-gray-200 rounded-full h-2.5">
                <div class="bg-blue-600 h-2.5 rounded-full" :style="{ width: uploadProgress + '%' }"></div>
              </div>
              <span class="text-sm text-gray-600">{{ uploadProgress }}%</span>
            </div>
            <span v-if="errors.image" class="text-red-500 text-sm">{{ errors.image }}</span>
          </div>

          <!-- introductoryVideo -->
          <div class="mb-2">
            <label class="block text-gray-700">رابط فيديو تعريفي</label>
            <input 
              v-model="formData.introductoryVideo" 
              type="text" 
              class="w-full p-2 border rounded" 

            />
            <span v-if="errors.introductoryVideo" class="text-red-500 text-sm">{{ errors.introductoryVideo }}</span>
          </div>

          <!-- tags -->
          <div class="mb-2">
            <label class="block text-gray-700">الكلمات المفتاحية</label>
            <input 
              v-model="formData.tags" 
              type="text" 
              class="w-full p-2 border rounded" 

            />
            <span v-if="errors.tags" class="text-red-500 text-sm">{{ errors.tags }}</span>
          </div>

          <!-- courseFees -->
          <div class="mb-2">
            <label class="block text-gray-700">رسوم الدورة</label>
            <input 
              v-model="formData.courseFees" 
              type="number" 
              class="w-full p-2 border rounded" 

            />
            <span v-if="errors.courseFees" class="text-red-500 text-sm">{{ errors.courseFees }}</span>
          </div>

          <!-- importantDates -->
          <div class="mb-2">
            <label class="block text-gray-700">التواريخ المهمة</label>
            <input 
              v-model="formData.importantDates" 
              type="text" 
              class="w-full p-2 border rounded" 

            />
            <span v-if="errors.importantDates" class="text-red-500 text-sm">{{ errors.importantDates }}</span>
          </div>

          <!-- language -->
          <div class="mb-2">
            <label class="block text-gray-700">Language</label>
            <select 
              v-model="formData.language" 
              class="w-full p-2 border rounded"
            >
              <option v-for="language in formData.localLanguages" :key="language.value" :value="language.value">
                {{ language.name }}
              </option>
            </select>
            <span v-if="errors.language" class="text-red-500 text-sm">{{ errors.language }}</span>
          </div>

          <!-- accessPassword -->
          <div class="mb-2">
            <label class="block text-gray-700">كلمة المرور</label>
            <input 
              v-model="formData.accessPassword" 
              type="text" 
              class="w-full p-2 border rounded" 

            />
            <span v-if="errors.accessPassword" class="text-red-500 text-sm">{{ errors.accessPassword }}</span>
          </div>

          <!-- passingMark -->
          <div class="mb-2">
            <label class="block text-gray-700">درجة النجاح</label>
            <input 
              v-model="formData.passingMark" 
              type="number" 
              class="w-full p-2 border rounded" 

            />
            <span v-if="errors.passingMark" class="text-red-500 text-sm">{{ errors.passingMark }}</span>
          </div>

          <!-- liveStreamLink -->
          <div class="mb-2">
            <label class="block text-gray-700">رابط البث المباشر</label>
            <input 
              v-model="formData.liveStreamLink" 
              type="text" 
              class="w-full p-2 border rounded" 

            />
            <span v-if="errors.liveStreamLink" class="text-red-500 text-sm">{{ errors.liveStreamLink }}</span>
          </div>

          <!-- flyer -->
          <div class="mb-2">
            <label class="block text-gray-700">نشرة إعلانية (Flyer)</label>
            <input
              type="file"
              @change="handleFlyerUpload"
              accept="image/*,.pdf"
              class="w-full p-2 border rounded"
            />
            <div v-if="flyerPreview.value" class="mt-2">
              <img v-if="!flyerPreview.value.includes('.pdf')" :src="flyerPreview.value" alt="Flyer Preview" class="max-w-xs max-h-32 rounded" />
              <div v-else class="text-sm text-gray-600">
                <svg class="w-8 h-8 inline" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" />
                </svg>
                PDF file selected
              </div>
            </div>
            <div v-if="flyerUploadProgress.value > 0 && flyerUploadProgress.value < 100" class="mt-2">
              <div class="w-full bg-gray-200 rounded-full h-2.5">
                <div class="bg-blue-600 h-2.5 rounded-full" :style="{ width: flyerUploadProgress.value + '%' }"></div>
              </div>
              <span class="text-sm text-gray-600">{{ flyerUploadProgress.value }}%</span>
            </div>
            <span v-if="errors.flyer" class="text-red-500 text-sm">{{ errors.flyer }}</span>
          </div>

          <!-- filePdf -->
          <div class="mb-2">
            <label class="block text-gray-700">ملف Pdf</label>
            <input 
              v-model="formData.filePdf" 
              type="text" 
              class="w-full p-2 border rounded" 

            />
            <span v-if="errors.filePdf" class="text-red-500 text-sm">{{ errors.filePdf }}</span>
          </div>

          


          <!-- certificate -->
          <div class="mb-2">
            <label class="block text-gray-700">certificate</label>
            <select 
              v-model="formData.certificate" 
              class="w-full p-2 border rounded"
            >
              <option v-for="certificate in formData.localCertificates" :key="certificate.value" :value="certificate.value">
                {{ certificate.name }}
              </option>
            </select>
            <span v-if="errors.certificate" class="text-red-500 text-sm">{{ errors.certificate }}</span>
          </div>
          
          <div class="mb-2">
            <label class="block text-gray-700">رسوم الشهادة</label>
            <input 
              v-model="formData.certificateCost" 
              type="number" 
              class="w-full p-2 border rounded" 

            />
            <span v-if="errors.certificateCost" class="text-red-500 text-sm">{{ errors.certificateCost }}</span>
          </div>


          <!-- effort -->
          <div class="mb-2 col-span-2">
            <QuillEditor
              v-model="formData.effort"
              label="effort"
              :error="errors.effort"
            />
          </div>

          <!-- overview -->
          <div class="mb-2 col-span-2">
            <QuillEditor
              v-model="formData.overview"
              label="overview"
              :error="errors.overview"
            />
        
            <!-- <span v-if="errors.overview" class="text-red-500 text-sm">{{ errors.overview }}</span> -->
          </div>

          <!-- introduction -->
          <div class="mb-2 col-span-2">
            <QuillEditor
              v-model="formData.introduction"
              label="introduction"
              :error="errors.introduction"
            />
          </div>

          <!-- learningOutcomes -->
          <div class="mb-2 col-span-2">
            <QuillEditor
              v-model="formData.learningOutcomes"
              label="learningOutcomes"
              :error="errors.learningOutcomes"
            />
          </div>

          <!-- requirements -->
          <div class="mb-2 col-span-2">
            <QuillEditor
              v-model="formData.requirements"
              label="requirements"
              :error="errors.requirements"
            />
          </div>

          <!-- targetStudents -->
          <div class="mb-2 col-span-2">
            <QuillEditor
              v-model="formData.targetStudents"
              label="targetStudents"
              :error="errors.targetStudents"
            />
          </div>


        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">

          <!-- isPaid -->
          <div class="mb-2 flex items-center">
            <input 
              v-model="formData.isPaid" 
              type="checkbox" 
              class="mr-2 leading-tight"

            />
            <label class="text-sm text-gray-700">هل برسوم؟</label>
            <span v-if="errors.isPaid" class="text-red-500 text-sm">{{ errors.isPaid }}</span>
          </div>

          <!-- isActive -->
          <div class="mb-2 flex items-center">
            <input 
              v-model="formData.isActive" 
              type="checkbox" 
              class="mr-2 leading-tight"

            />
            <label class="text-sm text-gray-700">هل الدورة متاحة للتسجيل؟</label>
            <span v-if="errors.isActive" class="text-red-500 text-sm">{{ errors.isActive }}</span>
          </div>

          <!-- isPrerecorded -->
          <div class="mb-2 flex items-center">
            <input 
              v-model="formData.isPrerecorded" 
              type="checkbox" 
              class="mr-2 leading-tight"

            />
            <label class="text-sm text-gray-700">مسجلة مسبقا</label>
            <span v-if="errors.isPrerecorded" class="text-red-500 text-sm">{{ errors.isPrerecorded }}</span>
          </div>

          <!-- isDeleted -->
          <div class="mb-2 flex items-center">
            <input 
              v-model="formData.isDeleted" 
              type="checkbox" 
              class="mr-2 leading-tight"

            />
            <label class="text-sm text-gray-700">محذوفة</label>
            <span v-if="errors.isDeleted" class="text-red-500 text-sm">{{ errors.isDeleted }}</span>
          </div>

          <!-- ishidden -->
          <div class="mb-2 flex items-center">
            <input 
              v-model="formData.ishidden" 
              type="checkbox" 
              class="mr-2 leading-tight"

            />
            <label class="text-sm text-gray-700">مخفية</label>
            <span v-if="errors.ishidden" class="text-red-500 text-sm">{{ errors.ishidden }}</span>
          </div>

          <!-- isReported -->
          <div class="mb-2 flex items-center">
            <input 
              v-model="formData.isReported" 
              type="checkbox" 
              class="mr-2 leading-tight"

            />
            <label class="text-sm text-gray-700">مبلغ عنه</label>
            <span v-if="errors.isReported" class="text-red-500 text-sm">{{ errors.isReported }}</span>
          </div>

          <!-- isPrivate -->
          <div class="mb-2 flex items-center">
            <input 
              v-model="formData.isPrivate" 
              type="checkbox" 
              class="mr-2 leading-tight"

            />
            <label class="text-sm text-gray-700">خاص</label>
            <span v-if="errors.isPrivate" class="text-red-500 text-sm">{{ errors.isPrivate }}</span>
          </div>

          <!-- isAdminApproved -->
          <div class="mb-2 flex items-center">
            <input 
              v-model="formData.isAdminApproved" 
              type="checkbox" 
              class="mr-2 leading-tight"

            />
            <label class="text-sm text-gray-700">تمت الموافقة</label>
            <span v-if="errors.isAdminApproved" class="text-red-500 text-sm">{{ errors.isAdminApproved }}</span>
          </div>

          <!-- isFeatured -->
          <div class="mb-2 flex items-center">
            <input 
              v-model="formData.isFeatured" 
              type="checkbox" 
              class="mr-2 leading-tight"

            />
            <label class="text-sm text-gray-700">مميزة</label>
            <span v-if="errors.isFeatured" class="text-red-500 text-sm">{{ errors.isFeatured }}</span>
          </div>

        </div>
        <!-- Buttons -->
        <div class="flex justify-end mt-4">
          <button type="button" @click="$emit('close')" class="bg-gray-500 text-white px-4 py-2 rounded mr-2">{{$t("Cancel")}}</button>
          <button type="submit" class="bg-blue-500 text-white px-4 py-2 rounded">{{$t("Save")}}</button>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
import { defineComponent, reactive, watch } from 'vue';
import api from '@/services/api';
import { validateForm } from '../validation/courseValidation'; // Import your validation function
import QuillEditor from './QuillEditor.vue'; // Import QuillEditor component

export default defineComponent({
  name: 'CourseModal',
  components: { QuillEditor },
  props: {
    course: {
      type: Object,
      default: () => ({ 
        id: 0,
    arName: '',
    enName: '',
    courseCategoryId: 0,
    courseCategory: null,
    applicationUserId: '',
    startingDate: null,
    endingDate: null,
    dateOfRecord: null,
    lastUpdate: null,
    totalMinutes: 0,
    image: '',
    introductoryVideo: '',
    flyer: '',
    filePdf: '',
    effort: '',
    isPaid: false,
    courseFees: 0.0,
    certificate: null,
    certificateCost: 0.0,
    isAdminApproved: false,
    isActive: false,
    isFeatured: false,
    overview: '',
    introduction: '',
    learningOutcomes: '',
    requirements: '',
    tags: '',
    targetStudents: '',
    importantDates: '',
    language: 0,
    isPrerecorded: false,
    isDeleted: false,
    isHidden: false,
    isReported: false,
    isPrivate: false,
    accessPassword: '',
    passingMark: 0,
    liveStreamLink: ''
      }),
    },
    isEditMode: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      localCourse: { ...this.course }  // Create a local copy of the course prop
    };
  },
  created() {
    this.fetchLanguages();
    this.fetchCertificates();
  },
  watch: {
    course: {
      handler(newCourse) {
        this.localCourse = { ...newCourse };  // Update the local copy when the prop changes
      },
      deep: true
    }
  },
  methods:{
    async fetchLanguages() {
      try {
        const response = await api.getLanguages();
        this.formData.localLanguages = response.data;
      } catch (error) {
        // Error handling could be improved with toast notifications
      }
    },
    async fetchCertificates() {
      try {
        const response = await api.getCertificates();
        this.formData.localCertificates = response.data;
      } catch (error) {
        // Error handling could be improved with toast notifications
      }
    }
  },
  setup(props, { emit }) {
    const formData = reactive({ ...props.course });
    const errors = reactive({});
    const imagePreview = reactive({ value: null });
    const uploadProgress = reactive({ value: 0 });
    const selectedImageFile = reactive({ value: null });
    const flyerPreview = reactive({ value: null });
    const flyerUploadProgress = reactive({ value: 0 });
    const selectedFlyerFile = reactive({ value: null });

    const handleSubmit = () => {
      const validationErrors = validateForm(formData);
      Object.assign(errors, validationErrors);

      if (Object.keys(errors).length === 0) {
        // Submit the form
      }
    };

    const handleImageUpload = async (event) => {
      const file = event.target.files[0];
      if (!file) return;

      // Validate file type
      const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
      if (!validTypes.includes(file.type)) {
        errors.image = 'Invalid file type. Only images are allowed.';
        return;
      }

      // Validate file size (5MB)
      if (file.size > 5 * 1024 * 1024) {
        errors.image = 'File size exceeds 5MB limit.';
        return;
      }

      // Clear any previous errors
      errors.image = '';

      // Create preview
      const reader = new FileReader();
      reader.onload = (e) => {
        imagePreview.value = e.target.result;
      };
      reader.readAsDataURL(file);

      // Store file for upload
      selectedImageFile.value = file;

      // Upload immediately
      try {
        uploadProgress.value = 50;
        const response = await api.uploadCourseImage(file);
        uploadProgress.value = 100;

        // Set the image URL in formData
        formData.image = response.data.url;

        // Reset progress after a short delay
        setTimeout(() => {
          uploadProgress.value = 0;
        }, 1000);
      } catch (error) {
        uploadProgress.value = 0;
        errors.image = error.response?.data?.error || 'Failed to upload image';
        imagePreview.value = null;
      }
    };

    const handleFlyerUpload = async (event) => {
      const file = event.target.files[0];
      if (!file) return;

      // Validate file type - allow images and PDFs
      const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp', 'application/pdf'];
      if (!validTypes.includes(file.type)) {
        errors.flyer = 'Invalid file type. Only images and PDFs are allowed.';
        return;
      }

      // Validate file size (10MB)
      if (file.size > 10 * 1024 * 1024) {
        errors.flyer = 'File size exceeds 10MB limit.';
        return;
      }

      // Clear any previous errors
      errors.flyer = '';

      // Create preview (for images only)
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (e) => {
          flyerPreview.value = e.target.result;
        };
        reader.readAsDataURL(file);
      } else {
        // For PDFs, just set a flag
        flyerPreview.value = 'pdf-file.pdf';
      }

      // Store file for upload
      selectedFlyerFile.value = file;

      // Upload immediately
      try {
        flyerUploadProgress.value = 50;
        const response = await api.uploadCourseFlyer(file);
        flyerUploadProgress.value = 100;

        // Set the flyer URL in formData
        formData.flyer = response.data.url;

        // Reset progress after a short delay
        setTimeout(() => {
          flyerUploadProgress.value = 0;
        }, 1000);
      } catch (error) {
        flyerUploadProgress.value = 0;
        errors.flyer = error.response?.data?.error || 'Failed to upload flyer';
        flyerPreview.value = null;
      }
    };

    const fetchCategories = async () => {
      try {
        const response = await api.getCategories();
        formData.localCategories = response.data;
      } catch (error) {
        // Error handling could be improved with toast notifications
      }
    };

    watch(
      () => props.course,
      (newCourse) => {
        Object.assign(formData, newCourse);
      },
      { immediate: true }
    );

    const onSubmit = (event) => {
      event.preventDefault();

      if (validateForm({ ...formData }, errors)) {
        emit('save', formData);
      }
    };
    
    const closeModal = () => {
      emit('close');
    };

    fetchCategories();

    return {
      handleSubmit,
      formData,
      errors,
      onSubmit,
      closeModal,
      handleImageUpload,
      imagePreview,
      uploadProgress,
      selectedImageFile,
      handleFlyerUpload,
      flyerPreview,
      flyerUploadProgress,
      selectedFlyerFile
    };
  },
});
</script>

