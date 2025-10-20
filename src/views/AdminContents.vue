<template>
  <div class="container mx-auto p-4">
    <h1 class="text-2xl font-bold mb-4 text-black dark:text-white">{{ $t("Manage Course Chapter Content") }}</h1>

    <!-- Search Input -->
    <input
      v-model="searchQuery"
      type="text"
      :placeholder="$t('Search course content...')"
      class="block mb-1 pt-2 ps-10 text-sm text-gray-900 border border-gray-300 rounded-lg w-80 bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
    />

    <!-- Content Management -->
    <section>
      <BaseButton
        @click="openCreateModal"
        variant="primary"
        class="mb-4"
      >
        <template #icon>
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
          </svg>
        </template>
        {{ $t("New Content") }}
      </BaseButton>

      <!-- Loading State -->
      <LoadingSpinner v-if="loading" center text="Loading content..." />

      <!-- Table -->
      <div v-else-if="filteredContent.length > 0" class="relative overflow-x-auto shadow-md sm:rounded-lg">
        <table class="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
          <thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr>
              <th scope="col" class="px-6 py-3">ID</th>
              <th scope="col" class="px-6 py-3">{{ $t("Title") }}</th>
              <th scope="col" class="px-6 py-3">{{ $t("Course Name") }}</th>
              <th scope="col" class="px-6 py-3">{{ $t("Actions") }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="content in paginatedContent" :key="content.id"
              class="odd:bg-white odd:dark:bg-gray-900 even:bg-gray-50 even:dark:bg-gray-800 border-b dark:border-gray-700">
              <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                {{ content.id }}
              </th>
              <td class="px-6 py-4">{{ content.title }}</td>
              <td class="px-6 py-4">
                {{ getCourseName(content) }}
              </td>
              <td class="px-6 py-4 space-x-2 rtl:space-x-reverse">
                <BaseButton @click="editContent(content)" variant="ghost" size="sm">
                  {{ $t("Edit") }}
                </BaseButton>
                <BaseButton @click="confirmDeleteContent(content.id)" variant="ghost" size="sm" class="text-red-600 hover:text-red-700 dark:text-red-500">
                  {{ $t("Delete") }}
                </BaseButton>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Empty State -->
      <EmptyState
        v-if="!loading && filteredContent.length === 0"
        :title="searchQuery ? 'No content found' : 'No content yet'"
        :description="searchQuery ? 'Try adjusting your search terms' : 'Get started by creating your first content item'"
        :action-text="searchQuery ? '' : $t('New Content')"
        @action="openCreateModal"
      >
        <template #icon>
          <svg class="w-8 h-8 text-gray-400 dark:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
          </svg>
        </template>
      </EmptyState>

      <!-- Pagination -->
      <BasePagination
        v-if="filteredContent.length > 0"
        :current-page="currentContentPage"
        :total-pages="totalContentPages"
        :total="filteredContent.length"
        :per-page="perPage"
        @page-changed="currentContentPage = $event"
      />
    </section>

    <!-- Modals -->
    <ContentModal
      :content="selectedContent"
      :isEditMode="isEditing"
      v-if="showContentModal"
      @close="showContentModal = false"
      @save="handleSaveContent"
    />

    <!-- Confirm Delete Modal -->
    <ConfirmModal
      v-model="showConfirmDelete"
      :title="$t('Delete Content')"
      :message="$t('Are you sure you want to delete this content? This action cannot be undone.')"
      :confirm-text="$t('Delete')"
      :cancel-text="$t('Cancel')"
      @confirm="deleteContent"
      @cancel="showConfirmDelete = false"
    />
  </div>
</template>

<script>
import ContentModal from '@/components/ContentModal.vue';
import ConfirmModal from '@/components/ConfirmModal.vue';
import EmptyState from '@/components/EmptyState.vue';
import BaseButton from '@/components/BaseButton.vue';
import BasePagination from '@/components/BasePagination.vue';
import LoadingSpinner from '@/components/LoadingSpinner.vue';
import api from '@/services/api';
import { useToast } from 'vue-toastification';

export default {
  name: 'CourseChapterContentView',
  components: {
    ContentModal,
    ConfirmModal,
    EmptyState,
    BaseButton,
    BasePagination,
    LoadingSpinner
  },
  setup() {
    const toast = useToast();
    return { toast };
  },
  data() {
    return {
      contentList: [],
      currentContentPage: 1,
      perPage: 10,
      showContentModal: false,
      selectedContent: null,
      isEditing: false,
      searchQuery: '',
      chapters: [],
      showConfirmDelete: false,
      contentToDelete: null,
      loading: false,
    };
  },
  computed: {
    filteredContent() {
      if (this.searchQuery) {
        const query = this.searchQuery.toLowerCase();
        return this.contentList.filter(content => {
          const titleMatch = content.title.toLowerCase().includes(query);
          const arNameMatch = content.courseChapter?.course?.arName?.toLowerCase().includes(query);
          const enNameMatch = content.courseChapter?.course?.enName?.toLowerCase().includes(query);
          return titleMatch || arNameMatch || enNameMatch;
        });
      }
      return this.contentList;
    },
    paginatedContent() {
      const start = (this.currentContentPage - 1) * this.perPage;
      const end = start + this.perPage;
      return this.filteredContent.slice(start, end);
    },
    totalContentPages() {
      return Math.ceil(this.filteredContent.length / this.perPage);
    },
    currentLocale() {
      return this.$i18n.locale;
    },
  },
  created() {
    this.fetchContent();
    this.fetchChapters();
  },
  methods: {
    async fetchChapters() {
      try {
        const response = await api.getChapters();
        this.chapters = response.data;
      } catch (error) {
        this.toast.error('Failed to load chapters');
      }
    },

    async fetchContent() {
      this.loading = true;
      try {
        const response = await api.getCourseChapterContent();
        this.contentList = response.data;
      } catch (error) {
        this.toast.error('Failed to load content');
      } finally {
        this.loading = false;
      }
    },

    async handleSaveContent({ contentData, file }) {
      try {
        if (this.isEditing) {
          await api.updateCourseChapterContent(contentData, file);
          const index = this.contentList.findIndex(content => content.id === contentData.id);
          if (index !== -1) {
            this.contentList[index] = contentData;
          }
          this.toast.success('Content updated successfully');
        } else {
          const response = await api.createCourseChapterContent(contentData, file);
          this.contentList.push(response.data);
          this.toast.success('Content created successfully');
        }
        this.showContentModal = false;
      } catch (error) {
        this.toast.error('Failed to save content');
      }
    },

    openCreateModal() {
      this.isEditing = false;
      this.resetSelectedContent();
      this.showContentModal = true;
    },

    resetSelectedContent() {
      this.selectedContent = {
        title: '',
        description: '',
        indx: 0,
        filePath: '',
        duration: '',
        isFree: false,
        isDownloadable: false,
        isDeleted: false,
        ishidden: false,
        isReported: false
      };
    },

    editContent(content) {
      this.isEditing = true;
      this.selectedContent = { ...content };
      this.showContentModal = true;
    },

    confirmDeleteContent(contentId) {
      this.contentToDelete = contentId;
      this.showConfirmDelete = true;
    },

    async deleteContent() {
      try {
        await api.deleteCourseChapterContent(this.contentToDelete);
        this.contentList = this.contentList.filter(content => content.id !== this.contentToDelete);
        this.toast.success('Content deleted successfully');
      } catch (error) {
        this.toast.error('Failed to delete content');
      } finally {
        this.showConfirmDelete = false;
        this.contentToDelete = null;
      }
    },

    getCourseName(content) {
      if (!content.courseChapter || !content.courseChapter.course) {
        return 'N/A';
      }
      const course = content.courseChapter.course;
      return this.currentLocale === 'ar' ? course.arName : course.enName;
    },
  },
};
</script>