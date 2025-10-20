<template>
  <div class="py-10 mt-10">
    <h1 class="text-center text-2xl font-bold mb-6 dark:text-white">{{ $t("Courses") }}</h1>

    <div v-for="category in categories" :key="category.id" class="mb-12">
      <div v-if="category.courses.length > 0">
        <h2 class="text-xl font-semibold mb-4 dark:text-white">{{ category.name }}</h2>

        <div v-if="loading" class="flex space-x-4 overflow-x-auto scrollbar-hide">
          <div v-for="n in 5" :key="n" class="flex-shrink-0 w-64 md:w-72 lg:w-80">
            <div class="p-4 border border-gray-200 rounded-lg shadow animate-pulse bg-gray-100 dark:bg-gray-700 h-48">
            </div>
          </div>
        </div>

        <div v-else>
          <div class="relative">
            <button @click="scrollLeft(category.id)" class="scroll-btn left-2">
              <svg class="w-6 h-6" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <div class="flex overflow-x-auto scrollbar-hide space-x-4 p-2 rtl:space-x-reverse"
              :ref="'scrollContainer_' + category.id">
              <router-link v-for="course in category.courses" :key="course.id"
                :to="{ name: 'CourseDetails', params: { id: course.id } }" class="flex-shrink-0 w-64 md:w-72 lg:w-80">
                <div class="course-card">

                  <img :src="getImageUrl(course.image)" alt="Course Image" class="w-full h-48 object-cover rounded-t-lg">
                  <div class="p-4">
                    <h5 class="text-lg font-bold text-gray-900 ">  {{ selectedLanguage === 'ar' ? course.arName : course.name }}</h5>
                  </div>
                </div>
              </router-link>
            </div>

            <button @click="scrollRight(category.id)" class="scroll-btn right-2">
              <svg class="w-6 h-6" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import api from '@/services/api';
import { getImageUrl } from '@/utils/imageHelper';

export default {
  name: 'CourseList',
  data() {
    return {
          selectedLanguage: 'en',
      categories: [],
      loading: true,
    };
  },
  mounted() {
    const lang = localStorage.getItem('selectedLanguage');
    if (lang) {
      this.selectedLanguage = lang;
    }
  },
  created() {
    this.fetchCategoriesWithCourses();
  },

  methods: {
    async fetchCategoriesWithCourses() {
      this.loading = true;
      try {
        const response = await api.getCategoriesWithCourses();
        this.categories = response.data;
      } catch (error) {
        // Error handling could be improved with toast notifications
      } finally {
        this.loading = false;
      }
    },
    scrollLeft(categoryId) {
      const container = this.$refs['scrollContainer_' + categoryId][0];
      container.scrollBy({ left: -250, behavior: 'smooth' });
    },
    scrollRight(categoryId) {
      const container = this.$refs['scrollContainer_' + categoryId][0];
      container.scrollBy({ left: 250, behavior: 'smooth' });
    },
    getImageUrl(imagePath) {
      return getImageUrl(imagePath);
    },
  },
};
</script>

<style scoped>
.scrollbar-hide::-webkit-scrollbar {
  display: none;
}

.scroll-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: rgba(0, 0, 0, 0.6);
  color: white;
  padding: 0.5rem;
  border-radius: 50%;
  z-index: 10;
  transition: background 0.3s;
}

.scroll-btn:hover {
  background: rgba(0, 0, 0, 0.8);
}

.course-card {
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  overflow: hidden;
  transition: transform 0.2s;
}

.course-card:hover {
  transform: scale(1.05);
}
</style>
