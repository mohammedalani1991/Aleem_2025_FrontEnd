<template>
    <div class="container mx-auto p-4">
      <h1 class="text-2xl font-bold mb-4 text-black dark:text-white">{{ $t("Manage Chapters") }}</h1>

      <!-- Search Input -->
      <input
        v-model="searchQuery"
        type="text"
        :placeholder="$t('Search chapters...')"
        class="block mb-1 pt-2 ps-10 text-sm text-gray-900 border border-gray-300 rounded-lg w-80 bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
      />

      <!-- Chapter Management -->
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
          {{ $t("New Chapter") }}
        </BaseButton>

        <!-- Loading State -->
        <LoadingSpinner v-if="loading" center text="Loading chapters..." />

        <!-- Table -->
        <div v-else-if="filteredChapters.length > 0" class="relative overflow-x-auto shadow-md sm:rounded-lg">
          <table class="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
            <thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
              <tr>
                <th scope="col" class="px-6 py-3">ID</th>
                <th scope="col" class="px-6 py-3">{{ $t("Name") }}</th>
                <th scope="col" class="px-6 py-3">{{ $t("Order") }}</th>
                <th scope="col" class="px-6 py-3">{{ $t("Course ID") }}</th>
                <th scope="col" class="px-6 py-3">{{ $t("Actions") }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="chapter in paginatedChapters" :key="chapter.id" class="odd:bg-white odd:dark:bg-gray-900 even:bg-gray-50 even:dark:bg-gray-800 border-b dark:border-gray-700">
                <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">{{ chapter.id }}</th>
                <td class="px-6 py-4">{{ chapter.name }}</td>
                <td class="px-6 py-4">{{ chapter.indx }}</td>
                <td class="px-6 py-4">{{ chapter.courseId }}</td>
                <td class="px-6 py-4 space-x-2 rtl:space-x-reverse">
                  <BaseButton @click="editChapter(chapter)" variant="ghost" size="sm">
                    {{ $t("Edit") }}
                  </BaseButton>
                  <BaseButton @click="confirmDeleteChapter(chapter.id)" variant="ghost" size="sm" class="text-red-600 hover:text-red-700 dark:text-red-500">
                    {{ $t("Delete") }}
                  </BaseButton>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Empty State -->
        <EmptyState
          v-if="!loading && filteredChapters.length === 0"
          :title="searchQuery ? 'No chapters found' : 'No chapters yet'"
          :description="searchQuery ? 'Try adjusting your search terms' : 'Get started by creating your first chapter'"
          :action-text="searchQuery ? '' : $t('New Chapter')"
          @action="openCreateModal"
        >
          <template #icon>
            <svg class="w-8 h-8 text-gray-400 dark:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </template>
        </EmptyState>

        <!-- Pagination -->
        <BasePagination
          v-if="filteredChapters.length > 0"
          :current-page="currentChapterPage"
          :total-pages="totalChapterPages"
          :total="filteredChapters.length"
          :per-page="perPage"
          @page-changed="currentChapterPage = $event"
        />
      </section>

      <!-- Modals -->
      <ChapterModal
        :chapter="selectedChapter"
        :isEditMode="isEditing"
        v-if="showChapterModal"
        @close="showChapterModal = false"
        @save="handleSaveChapter"
      />

      <!-- Confirm Delete Modal -->
      <ConfirmModal
        v-model="showConfirmDelete"
        :title="$t('Delete Chapter')"
        :message="$t('Are you sure you want to delete this chapter? This action cannot be undone.')"
        :confirm-text="$t('Delete')"
        :cancel-text="$t('Cancel')"
        @confirm="deleteChapter"
        @cancel="showConfirmDelete = false"
      />
    </div>
  </template>
  
  <script>
  import ChapterModal from '@/components/ChapterModal.vue';
  import ConfirmModal from '@/components/ConfirmModal.vue';
  import EmptyState from '@/components/EmptyState.vue';
  import BaseButton from '@/components/BaseButton.vue';
  import BasePagination from '@/components/BasePagination.vue';
  import LoadingSpinner from '@/components/LoadingSpinner.vue';
  import api from '@/services/api';
  import { useToast } from 'vue-toastification';

  export default {
    name: 'CourseChaptersView',
    components: {
      ChapterModal,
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
        chapters: [],
        currentChapterPage: 1,
        perPage: 10,
        showChapterModal: false,
        selectedChapter: null,
        isEditing: false,
        searchQuery: '',
        showConfirmDelete: false,
        chapterToDelete: null,
        loading: false,
      };
    },
    computed: {
      filteredChapters() {
        if (this.searchQuery) {
          return this.chapters.filter(chapter =>
            chapter.name.toLowerCase().includes(this.searchQuery.toLowerCase())
          );
        }
        return this.chapters;
      },
      paginatedChapters() {
        const start = (this.currentChapterPage - 1) * this.perPage;
        const end = start + this.perPage;
        return this.filteredChapters.slice(start, end);
      },
      totalChapterPages() {
        return Math.ceil(this.filteredChapters.length / this.perPage);
      },
    },
    created() {
      this.fetchChapters();
    },
    methods: {
      async fetchChapters() {
        this.loading = true;
        try {
          const response = await api.getChapters();
          this.chapters = response.data;
        } catch (error) {
          this.toast.error('Failed to load chapters');
        } finally {
          this.loading = false;
        }
      },

      async handleSaveChapter(chapterData) {
        try {
          if (this.isEditing) {
            await api.updateChapter(chapterData);
            const index = this.chapters.findIndex(ch => ch.id === chapterData.id);
            if (index !== -1) {
              this.chapters[index] = chapterData;
            }
            this.toast.success('Chapter updated successfully');
          } else {
            const response = await api.createChapter(chapterData);
            this.chapters.push(response.data);
            this.toast.success('Chapter created successfully');
          }
          this.showChapterModal = false;
        } catch (error) {
          this.toast.error('Failed to save chapter');
        }
      },

      openCreateModal() {
        this.isEditing = false;
        this.selectedChapter = null;
        this.showChapterModal = true;
      },

      editChapter(chapter) {
        this.isEditing = true;
        this.selectedChapter = { ...chapter };
        this.showChapterModal = true;
      },

      confirmDeleteChapter(chapterId) {
        this.chapterToDelete = chapterId;
        this.showConfirmDelete = true;
      },

      async deleteChapter() {
        try {
          await api.deleteChapter(this.chapterToDelete);
          this.chapters = this.chapters.filter(chapter => chapter.id !== this.chapterToDelete);
          this.toast.success('Chapter deleted successfully');
        } catch (error) {
          this.toast.error('Failed to delete chapter');
        } finally {
          this.showConfirmDelete = false;
          this.chapterToDelete = null;
        }
      },
    },
  };
  </script>
  