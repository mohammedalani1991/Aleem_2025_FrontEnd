<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900 pt-20">
    <!-- Loading State -->
    <div v-if="loading" class="flex items-center justify-center h-screen">
      <div class="text-center">
        <svg class="animate-spin h-12 w-12 mx-auto text-blue-600" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <p class="mt-4 text-gray-600 dark:text-gray-400">{{ $t('Loading course...') }}</p>
      </div>
    </div>

    <!-- Main Layout -->
    <div v-else class="flex h-screen">
      <!-- Sidebar -->
      <aside
        :class="{'translate-x-0': sidebarOpen, '-translate-x-full': !sidebarOpen}"
        class="fixed lg:static inset-y-0 left-0 z-10 w-80 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 overflow-y-auto transition-transform duration-300 pt-20 lg:pt-20"
      >
        <div class="p-4">
          <h2 class="text-xl font-bold text-gray-900 dark:text-white mb-2">{{ course?.enName || course?.arName }}</h2>

          <!-- Progress Info -->
          <div class="mb-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <div class="flex items-center justify-between text-sm mb-2">
              <span class="text-gray-700 dark:text-gray-300">{{ $t('Progress') }}</span>
              <span class="font-semibold text-blue-600 dark:text-blue-400">
                {{ currentContentNumber }}/{{ totalContentCount }}
              </span>
            </div>
            <div class="w-full bg-gray-200 rounded-full h-2 dark:bg-gray-700">
              <div
                class="bg-blue-600 h-2 rounded-full transition-all duration-300"
                :style="{ width: totalContentCount > 0 ? ((currentContentNumber / totalContentCount) * 100) + '%' : '0%' }"
              ></div>
            </div>
          </div>

          <!-- Chapters List -->
          <div class="space-y-2">
            <div v-for="(chapter, chapterIndex) in chapters" :key="chapter.id" class="border border-gray-200 dark:border-gray-700 rounded-lg">
              <button
                @click="toggleChapter(chapterIndex)"
                class="w-full p-3 flex items-center justify-between text-left hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg"
              >
                <div class="flex-1">
                  <div class="font-semibold text-gray-900 dark:text-white">{{ chapter.name }}</div>
                  <div class="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    {{ chapter.contents.length }} {{ chapter.contents.length === 1 ? $t('item') : $t('items') }}
                  </div>
                </div>
                <svg :class="{'rotate-180': openChapters[chapterIndex]}" class="w-5 h-5 transition-transform flex-shrink-0 ml-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd"></path>
                </svg>
              </button>

              <!-- Content Items -->
              <div v-show="openChapters[chapterIndex]" class="p-2 space-y-1">
                <!-- Empty State -->
                <div v-if="chapter.contents.length === 0" class="p-4 text-center text-sm text-gray-500 dark:text-gray-400">
                  <svg class="w-12 h-12 mx-auto mb-2 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clip-rule="evenodd"></path>
                  </svg>
                  {{ $t('No content available in this chapter') }}
                </div>

                <!-- Content List -->
                <button
                  v-for="content in chapter.contents"
                  :key="content.id"
                  @click="playContent(content, chapterIndex)"
                  :class="{'bg-blue-50 dark:bg-blue-900 border-blue-500': currentContent?.id === content.id}"
                  class="w-full p-2 flex items-center gap-2 text-left hover:bg-gray-100 dark:hover:bg-gray-700 rounded border border-transparent"
                >
                  <!-- Icon based on content type -->
                  <svg v-if="[0,1,4].includes(content.contentType)" class="w-5 h-5 flex-shrink-0 text-gray-600 dark:text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z"></path>
                  </svg>
                  <svg v-else-if="content.contentType === 2" class="w-5 h-5 flex-shrink-0 text-gray-600 dark:text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clip-rule="evenodd"></path>
                  </svg>
                  <svg v-else class="w-5 h-5 flex-shrink-0 text-gray-600 dark:text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M12.586 4.586a2 2 0 112.828 2.828l-3 3a2 2 0 01-2.828 0 1 1 0 00-1.414 1.414 4 4 0 005.656 0l3-3a4 4 0 00-5.656-5.656l-1.5 1.5a1 1 0 101.414 1.414l1.5-1.5zm-5 5a2 2 0 012.828 0 1 1 0 101.414-1.414 4 4 0 00-5.656 0l-3 3a4 4 0 105.656 5.656l1.5-1.5a1 1 0 10-1.414-1.414l-1.5 1.5a2 2 0 11-2.828-2.828l3-3z" clip-rule="evenodd"></path>
                  </svg>
                  <div class="flex-1 min-w-0">
                    <p class="text-sm font-medium text-gray-900 dark:text-white truncate">{{ content.title }}</p>
                    <div class="flex items-center gap-2 mt-1">
                      <span v-if="content.duration" class="text-xs text-gray-500 dark:text-gray-400">
                        {{ formatDuration(content.duration) }}
                      </span>
                      <span v-if="content.isFree" class="inline-flex items-center px-1.5 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300">
                        {{ $t('Free') }}
                      </span>
                    </div>
                  </div>
                </button>
              </div>
            </div>
          </div>

          <!-- Keyboard Shortcuts Hint -->
          <div class="mt-6 p-3 bg-gray-50 dark:bg-gray-900/50 rounded-lg border border-gray-200 dark:border-gray-700">
            <h3 class="text-xs font-semibold text-gray-700 dark:text-gray-300 mb-2">{{ $t('Keyboard Shortcuts') }}</h3>
            <div class="space-y-1 text-xs text-gray-600 dark:text-gray-400">
              <div class="flex justify-between">
                <span>{{ $t('Previous') }}</span>
                <kbd class="px-2 py-0.5 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded">←</kbd>
              </div>
              <div class="flex justify-between">
                <span>{{ $t('Next') }}</span>
                <kbd class="px-2 py-0.5 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded">→</kbd>
              </div>
              <div class="flex justify-between">
                <span>{{ $t('Toggle chapter') }}</span>
                <kbd class="px-2 py-0.5 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded">1-9</kbd>
              </div>
            </div>
          </div>
        </div>
      </aside>

      <!-- Mobile Sidebar Toggle -->
      <button
        @click="sidebarOpen = !sidebarOpen"
        class="lg:hidden fixed top-24 left-4 z-30 p-2 bg-white dark:bg-gray-800 rounded-lg shadow-lg"
      >
        <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
          <path fill-rule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clip-rule="evenodd"></path>
        </svg>
      </button>

      <!-- Main Content Area -->
      <main class="flex-1 overflow-y-auto p-6">
        <!-- Course Navigation Header -->
        <div class="max-w-5xl mx-auto mb-6">
          <div class="flex items-center justify-between mb-4">
            <!-- Breadcrumb -->
            <nav class="flex" aria-label="Breadcrumb">
              <ol class="inline-flex items-center space-x-1 md:space-x-3">
                <li class="inline-flex items-center">
                  <router-link :to="`/courses/${$route.params.id}`" class="inline-flex items-center text-sm font-medium text-gray-700 hover:text-blue-600 dark:text-gray-400 dark:hover:text-white">
                    <svg class="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z"></path>
                    </svg>
                    {{ $t('Course Details') }}
                  </router-link>
                </li>
                <li aria-current="page">
                  <div class="flex items-center">
                    <svg class="w-6 h-6 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                      <path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd"></path>
                    </svg>
                    <span class="ml-1 text-sm font-medium text-gray-500 md:ml-2 dark:text-gray-400">{{ $t('Learning') }}</span>
                  </div>
                </li>
              </ol>
            </nav>

            <!-- Back Button -->
            <router-link
              :to="`/courses/${$route.params.id}`"
              class="inline-flex items-center px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-100 focus:ring-4 focus:ring-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:bg-gray-700 dark:focus:ring-gray-700"
            >
              <svg class="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clip-rule="evenodd"></path>
              </svg>
              {{ $t('Back to Course') }}
            </router-link>
          </div>
        </div>

        <div v-if="currentContent" class="max-w-5xl mx-auto">
          <!-- Video/Content Player -->
          <div class="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden mb-6">
            <!-- Video Player for video content types -->
            <div v-if="isVideoContent(currentContent.contentType)" class="relative" style="padding-bottom: 56.25%;">
              <iframe
                :src="getVideoEmbedUrl(currentContent)"
                class="absolute top-0 left-0 w-full h-full"
                frameborder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowfullscreen
              ></iframe>
            </div>

            <!-- File Preview -->
            <div v-else-if="currentContent.contentType === 2" class="p-8 text-center">
              <svg class="w-24 h-24 mx-auto mb-4 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clip-rule="evenodd"></path>
              </svg>
              <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">{{ currentContent.title }}</h3>
              <a
                v-if="currentContent.isDownloadable"
                :href="getVideoEmbedUrl(currentContent)"
                download
                target="_blank"
                class="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clip-rule="evenodd"></path>
                </svg>
                {{ $t('Download File') }}
              </a>
            </div>

            <!-- Website Link -->
            <div v-else-if="currentContent.contentType === 3" class="relative" style="padding-bottom: 56.25%;">
              <iframe
                :src="currentContent.filePath"
                class="absolute top-0 left-0 w-full h-full"
                frameborder="0"
              ></iframe>
            </div>
          </div>

          <!-- Content Info -->
          <div class="bg-white dark:bg-gray-800 rounded-lg shadow p-6 mb-6">
            <h1 class="text-2xl font-bold text-gray-900 dark:text-white mb-2">{{ currentContent.title }}</h1>
            <p class="text-gray-700 dark:text-gray-300 mb-4">{{ currentContent.description }}</p>

            <div class="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
              <span v-if="currentContent.duration" class="flex items-center">
                <svg class="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clip-rule="evenodd"></path>
                </svg>
                {{ formatDuration(currentContent.duration) }}
              </span>
              <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300">
                {{ getContentTypeLabel(currentContent.contentType) }}
              </span>
              <span v-if="currentContent.isFree" class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300">
                {{ $t('Free') }}
              </span>
            </div>
          </div>

          <!-- Navigation -->
          <div class="flex justify-between items-center">
            <button
              @click="prevContent"
              :disabled="!hasPrev"
              class="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clip-rule="evenodd"></path>
              </svg>
              {{ $t('Previous') }}
            </button>

            <button
              @click="nextContent"
              :disabled="!hasNext"
              class="inline-flex items-center px-4 py-2 border border-transparent rounded-lg text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {{ $t('Next') }}
              <svg class="w-5 h-5 ml-2" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd"></path>
              </svg>
            </button>
          </div>
        </div>

        <!-- No Content Selected -->
        <div v-else class="flex items-center justify-center h-full">
          <div class="text-center">
            <svg class="w-24 h-24 mx-auto text-gray-400 mb-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z"></path>
            </svg>
            <p class="text-xl text-gray-600 dark:text-gray-400">{{ $t('Select a lesson to start learning') }}</p>
          </div>
        </div>
      </main>
    </div>
  </div>
</template>

<script>
import api from '@/services/api';
import { getVideoEmbedUrl, isVideoContent } from '@/utils/videoHelper';
import { showToast } from '@/services/toastService';

export default {
  name: 'CourseLearn',
  data() {
    return {
      course: null,
      chapters: [],
      currentContent: null,
      currentChapterIndex: null,
      currentContentIndex: null,
      loading: true,
      sidebarOpen: true,
      openChapters: {}
    };
  },
  computed: {
    flattenedContent() {
      const content = [];
      this.chapters.forEach((chapter, chapterIndex) => {
        chapter.contents.forEach((item, contentIndex) => {
          content.push({ ...item, chapterIndex, contentIndex });
        });
      });
      return content;
    },
    currentFlatIndex() {
      if (this.currentChapterIndex === null || this.currentContentIndex === null) return -1;
      let index = 0;
      for (let i = 0; i < this.currentChapterIndex; i++) {
        index += this.chapters[i].contents.length;
      }
      return index + this.currentContentIndex;
    },
    hasPrev() {
      return this.currentFlatIndex > 0;
    },
    hasNext() {
      return this.currentFlatIndex < this.flattenedContent.length - 1;
    },
    totalContentCount() {
      return this.flattenedContent.length;
    },
    currentContentNumber() {
      return this.currentFlatIndex + 1;
    }
  },
  methods: {
    getVideoEmbedUrl,
    isVideoContent,
    formatDuration(duration) {
      if (!duration) return '';
      // If duration is already formatted (contains ':'), return as-is
      if (duration.includes(':')) return duration;
      // If it's a number or numeric string, convert to minutes format
      const minutes = parseInt(duration);
      if (isNaN(minutes)) return duration;
      if (minutes < 60) return `${minutes} min`;
      const hours = Math.floor(minutes / 60);
      const mins = minutes % 60;
      return `${hours}h ${mins}m`;
    },
    getContentTypeLabel(contentType) {
      const types = {
        0: 'Vimeo',
        1: 'YouTube',
        2: 'File',
        3: 'Website',
        4: 'Loom'
      };
      return types[contentType] || 'Content';
    },
    async fetchCourseData() {
      const courseId = this.$route.params.id;

      try {
        // Fetch course details
        const courseRes = await api.getCourse(courseId);
        this.course = courseRes.data;

        // Fetch chapters
        const chaptersRes = await api.getCourseChapters(courseId);
        const chapters = chaptersRes.data;

        // Fetch content for each chapter
        const chaptersWithContent = await Promise.all(
          chapters.map(async (chapter) => {
            try {
              const contentRes = await api.getChapterContents(chapter.id);
              return {
                ...chapter,
                contents: contentRes.data || []
              };
            } catch (err) {
              console.error(`Error fetching contents for chapter ${chapter.id}:`, err);
              return {
                ...chapter,
                contents: []
              };
            }
          })
        );

        this.chapters = chaptersWithContent;

        // Open first chapter by default
        if (this.chapters.length > 0) {
          this.openChapters[0] = true;

          // Play first content if available
          if (this.chapters[0].contents.length > 0) {
            this.playContent(this.chapters[0].contents[0], 0);
          }
        }

      } catch (err) {
        console.error('Failed to load course data', err);
        showToast.error(this.$t('Failed to load course content'));
      } finally {
        this.loading = false;
      }
    },
    toggleChapter(chapterIndex) {
      this.openChapters[chapterIndex] = !this.openChapters[chapterIndex];
    },
    playContent(content, chapterIndex) {
      this.currentContent = content;

      // Find the content index within the chapter
      const contentIndex = this.chapters[chapterIndex].contents.findIndex(c => c.id === content.id);
      this.currentChapterIndex = chapterIndex;
      this.currentContentIndex = contentIndex;

      // Ensure the chapter is open
      this.openChapters[chapterIndex] = true;

      // Close sidebar on mobile
      if (window.innerWidth < 1024) {
        this.sidebarOpen = false;
      }
    },
    nextContent() {
      const nextIndex = this.currentFlatIndex + 1;
      if (nextIndex < this.flattenedContent.length) {
        const nextItem = this.flattenedContent[nextIndex];
        const chapter = this.chapters[nextItem.chapterIndex];
        const content = chapter.contents[nextItem.contentIndex];
        this.playContent(content, nextItem.chapterIndex);
      }
    },
    prevContent() {
      const prevIndex = this.currentFlatIndex - 1;
      if (prevIndex >= 0) {
        const prevItem = this.flattenedContent[prevIndex];
        const chapter = this.chapters[prevItem.chapterIndex];
        const content = chapter.contents[prevItem.contentIndex];
        this.playContent(content, prevItem.chapterIndex);
      }
    },
    handleKeyPress(event) {
      // Arrow Left / Right for navigation
      if (event.key === 'ArrowLeft' && this.hasPrev) {
        this.prevContent();
      } else if (event.key === 'ArrowRight' && this.hasNext) {
        this.nextContent();
      }
      // Escape to close mobile sidebar
      else if (event.key === 'Escape' && this.sidebarOpen && window.innerWidth < 1024) {
        this.sidebarOpen = false;
      }
      // Numbers 1-9 to toggle chapters
      else if (event.key >= '1' && event.key <= '9') {
        const chapterIndex = parseInt(event.key) - 1;
        if (chapterIndex < this.chapters.length) {
          this.toggleChapter(chapterIndex);
        }
      }
    }
  },
  mounted() {
    this.fetchCourseData();
    // Add keyboard event listener
    window.addEventListener('keydown', this.handleKeyPress);
  },
  beforeUnmount() {
    // Clean up keyboard event listener
    window.removeEventListener('keydown', this.handleKeyPress);
  }
};
</script>
