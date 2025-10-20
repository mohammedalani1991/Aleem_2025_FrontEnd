<template>
  <div class="container mx-auto p-4">
    <h1 class="text-2xl font-bold mb-4 text-black dark:text-white">{{ $t("Manage categories") }}</h1>

    <!-- Search Input -->

    <input
      v-model="searchQuery"
      type="text"
      placeholder="Search categories..."
      class="block mb-1 pt-2 ps-10 text-sm text-gray-900 border border-gray-300 rounded-lg w-80 bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" 
    />

    <!-- Category Management -->
    <section>
      <BaseButton
        @click="showCategoryModal = true; isEditing = false; selectedCategory = null"
        variant="primary"
        class="mb-4"
      >
        <template #icon>
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
          </svg>
        </template>
        {{ $t("new category") }}
      </BaseButton>


      <!-- Loading State -->
      <LoadingSpinner v-if="loading" center text="Loading categories..." />

      <!-- Table -->
      <div v-else-if="filteredCategories.length > 0" class="relative overflow-x-auto shadow-md sm:rounded-lg">
        <table class="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
          <thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr>
              <th scope="col" class="px-6 py-3">ID</th>
              <th scope="col" class="px-6 py-3">Name</th>
              <th scope="col" class="px-6 py-3">{{ $t("Actions") }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="category in paginatedCategories" :key="category.id" class="odd:bg-white odd:dark:bg-gray-900 even:bg-gray-50 even:dark:bg-gray-800 border-b dark:border-gray-700">
              <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">{{ category.id }}</th>
              <td class="px-6 py-4">{{ category.name }}</td>
              <td class="px-6 py-4 space-x-2 rtl:space-x-reverse">
                <BaseButton @click="editCategory(category)" variant="ghost" size="sm">
                  {{ $t("Edit") }}
                </BaseButton>
                <BaseButton @click="confirmDeleteCategory(category.id)" variant="ghost" size="sm" class="text-red-600 hover:text-red-700 dark:text-red-500">
                  {{ $t("Delete") }}
                </BaseButton>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Empty State -->
      <EmptyState
        v-if="!loading && filteredCategories.length === 0"
        :title="searchQuery ? 'No categories found' : 'No categories yet'"
        :description="searchQuery ? 'Try adjusting your search terms' : 'Get started by creating your first category'"
        :action-text="searchQuery ? '' : $t('new category')"
        @action="showCategoryModal = true; isEditing = false"
      >
        <template #icon>
          <svg class="w-8 h-8 text-gray-400 dark:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
          </svg>
        </template>
      </EmptyState>

      <!-- Pagination -->
      <BasePagination
        v-if="filteredCategories.length > 0"
        :current-page="currentCategoryPage"
        :total-pages="totalCategoryPages"
        :total="filteredCategories.length"
        :per-page="perPage"
        @page-changed="currentCategoryPage = $event"
      />
    </section>

    <!-- Modals -->
    <CategoryModal
      :category="selectedCategory"
      :isEditMode="isEditing"
      v-if="showCategoryModal"
      @close="showCategoryModal = false"
      @save="handleSaveCategory"
    />

    <!-- Confirm Delete Modal -->
    <ConfirmModal
      v-model="showConfirmDelete"
      title="Delete Category"
      message="Are you sure you want to delete this category? This action cannot be undone."
      confirm-text="Delete"
      cancel-text="Cancel"
      @confirm="deleteCategory"
      @cancel="showConfirmDelete = false"
    />
  </div>
</template>
<script>
import CategoryModal from '@/components/CategoryModal.vue';
import ConfirmModal from '@/components/ConfirmModal.vue';
import EmptyState from '@/components/EmptyState.vue';
import BaseButton from '@/components/BaseButton.vue';
import BasePagination from '@/components/BasePagination.vue';
import LoadingSpinner from '@/components/LoadingSpinner.vue';
import api from '@/services/api';
import { useToast } from 'vue-toastification';

export default {
  name: 'CategoriesView',
  components: {
    CategoryModal,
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
      categories: [],
      currentCategoryPage: 1,
      perPage: 10,
      showCategoryModal: false,
      selectedCategory: null,
      isEditing: false,
      searchQuery: '',
      showConfirmDelete: false,
      categoryToDelete: null,
      loading: false,
    };
  },
  computed: {
    filteredCategories() {
      if (this.searchQuery) {
        return this.categories.filter(category =>
          category.name.toLowerCase().includes(this.searchQuery.toLowerCase())
        );
      }
      return this.categories;
    },
    paginatedCategories() {
      const start = (this.currentCategoryPage - 1) * this.perPage;
      const end = start + this.perPage;
      return this.filteredCategories.slice(start, end);
    },
    totalCategoryPages() {
      return Math.ceil(this.filteredCategories.length / this.perPage);
    },
  },
  created() {
    this.fetchCategories();
  },
  methods: {
    async fetchCategories() {
      this.loading = true;
      try {
        const response = await api.getCategories();
        this.categories = response.data;
      } catch (error) {
        this.toast.error('Failed to load categories');
      } finally {
        this.loading = false;
      }
    },
    async handleSaveCategory({ categoryData, file }) {
      try {
        if (this.isEditing) {
          // Update with or without file
          if (file) {
            await api.updateCategoryWithFile(categoryData.id, categoryData, file);
          } else {
            await api.updateCategory(categoryData);
          }

          // Refresh the category list to get updated image URL
          const response = await api.getCategory(categoryData.id);
          const index = this.categories.findIndex(cat => cat.id === categoryData.id);
          if (index !== -1) {
            this.categories[index] = response.data;
          }
          this.toast.success('Category updated successfully');
        } else {
          // Create with file
          const response = await api.createCategoryWithFile(categoryData, file);
          this.categories.push(response.data);
          this.toast.success('Category created successfully');
        }
        this.showCategoryModal = false;
      } catch (error) {
        console.error('Error saving category:', error);
        this.toast.error(error.response?.data?.error || 'Failed to save category');
      }
    },
    editCategory(category) {
      this.isEditing = true;
      this.selectedCategory = { ...category };
      this.showCategoryModal = true;
    },
    confirmDeleteCategory(categoryId) {
      this.categoryToDelete = categoryId;
      this.showConfirmDelete = true;
    },
    async deleteCategory() {
      try {
        await api.deleteCategory(this.categoryToDelete);
        this.categories = this.categories.filter(category => category.id !== this.categoryToDelete);
        this.toast.success('Category deleted successfully');
      } catch (error) {
        this.toast.error('Failed to delete category');
      } finally {
        this.showConfirmDelete = false;
        this.categoryToDelete = null;
      }
    },
    prevCategoryPage() {
      if (this.currentCategoryPage > 1) {
        this.currentCategoryPage--;
      }
    },
    nextCategoryPage() {
      if (this.currentCategoryPage < this.totalCategoryPages) {
        this.currentCategoryPage++;
      }
    },
  },
};
</script>
