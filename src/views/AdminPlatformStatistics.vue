<template>
  <div class="container mx-auto p-4">
    <h1 class="text-2xl font-bold mb-4 text-black dark:text-white">{{ $t("Manage Platform Statistics") }}</h1>

    <!-- Search Input -->
    <input
      v-model="searchQuery"
      type="text"
      :placeholder="$t('Search statistics by key or label...')"
      class="block mb-1 pt-2 ps-10 text-sm text-gray-900 border border-gray-300 rounded-lg w-80 bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
    />

    <!-- Platform Statistics Management -->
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
        {{ $t("New Statistic") }}
      </BaseButton>

      <!-- Loading State -->
      <LoadingSpinner v-if="loading" center text="Loading statistics..." />

      <!-- Table -->
      <div v-else-if="filteredStatistics.length > 0" class="relative overflow-x-auto shadow-md sm:rounded-lg">
        <table class="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
          <thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr>
              <th scope="col" class="px-6 py-3">{{ $t("Display Order") }}</th>
              <th scope="col" class="px-6 py-3">{{ $t("Key (Arabic)") }}</th>
              <th scope="col" class="px-6 py-3">{{ $t("Key (English)") }}</th>
              <th scope="col" class="px-6 py-3">{{ $t("Arabic Label") }}</th>
              <th scope="col" class="px-6 py-3">{{ $t("English Label") }}</th>
              <th scope="col" class="px-6 py-3">{{ $t("Value") }}</th>
              <th scope="col" class="px-6 py-3">{{ $t("Icon") }}</th>
              <th scope="col" class="px-6 py-3">{{ $t("Status") }}</th>
              <th scope="col" class="px-6 py-3">{{ $t("Actions") }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="statistic in paginatedStatistics" :key="statistic.id" class="odd:bg-white odd:dark:bg-gray-900 even:bg-gray-50 even:dark:bg-gray-800 border-b dark:border-gray-700">
              <td class="px-6 py-4 font-medium text-gray-900 dark:text-white">{{ statistic.displayOrder }}</td>
              <td class="px-6 py-4">{{ statistic.statisticKey }}</td>
              <td class="px-6 py-4">{{ statistic.enStatisticKey }}</td>
              <td class="px-6 py-4">{{ statistic.arLabel }}</td>
              <td class="px-6 py-4">{{ statistic.enLabel }}</td>
              <td class="px-6 py-4 font-bold text-blue-600 dark:text-blue-400">{{ statistic.value.toLocaleString() }}</td>
              <td class="px-6 py-4">
                <span v-if="statistic.icon" class="text-xs bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">{{ statistic.icon }}</span>
                <span v-else class="text-gray-400">-</span>
              </td>
              <td class="px-6 py-4">
                <span :class="statistic.isActive ? 'text-green-600 dark:text-green-500' : 'text-red-600 dark:text-red-500'">
                  {{ statistic.isActive ? $t('Active') : $t('Inactive') }}
                </span>
              </td>
              <td class="px-6 py-4 space-x-2 rtl:space-x-reverse">
                <BaseButton @click="editStatistic(statistic)" variant="ghost" size="sm">
                  {{ $t("Edit") }}
                </BaseButton>
                <BaseButton @click="confirmDeleteStatistic(statistic.id)" variant="ghost" size="sm" class="text-red-600 hover:text-red-700 dark:text-red-500">
                  {{ $t("Delete") }}
                </BaseButton>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Empty State -->
      <EmptyState
        v-if="!loading && filteredStatistics.length === 0"
        :title="searchQuery ? $t('No statistics found') : $t('No statistics yet')"
        :description="searchQuery ? $t('Try adjusting your search terms') : $t('Get started by creating your first platform statistic')"
        :action-text="searchQuery ? '' : $t('New Statistic')"
        @action="openCreateModal"
      >
        <template #icon>
          <svg class="w-8 h-8 text-gray-400 dark:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
        </template>
      </EmptyState>

      <!-- Pagination -->
      <BasePagination
        v-if="filteredStatistics.length > 0"
        :current-page="currentPage"
        :total-pages="totalPages"
        :total="filteredStatistics.length"
        :per-page="perPage"
        @page-changed="currentPage = $event"
      />
    </section>

    <!-- Modals -->
    <PlatformStatisticModal
      :statistic="currentStatistic"
      :isEditMode="isEditing"
      v-if="showModal"
      @close="showModal = false"
      @save="handleSaveStatistic"
    />

    <!-- Confirm Delete Modal -->
    <ConfirmModal
      v-model="showConfirmDelete"
      :title="$t('Delete Statistic')"
      :message="$t('Are you sure you want to delete this statistic? This action cannot be undone.')"
      :confirm-text="$t('Delete')"
      :cancel-text="$t('Cancel')"
      @confirm="deleteStatistic"
      @cancel="showConfirmDelete = false"
    />
  </div>
</template>

<script>
import PlatformStatisticModal from '@/components/PlatformStatisticModal.vue';
import ConfirmModal from '@/components/ConfirmModal.vue';
import EmptyState from '@/components/EmptyState.vue';
import BaseButton from '@/components/BaseButton.vue';
import BasePagination from '@/components/BasePagination.vue';
import LoadingSpinner from '@/components/LoadingSpinner.vue';
import api from '@/services/api';
import { useToast } from 'vue-toastification';

export default {
  name: 'AdminPlatformStatisticsView',
  components: {
    PlatformStatisticModal,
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
      statistics: [],
      currentPage: 1,
      perPage: 10,
      showModal: false,
      currentStatistic: {},
      isEditing: false,
      searchQuery: '',
      showConfirmDelete: false,
      statisticToDelete: null,
      loading: false,
    };
  },
  computed: {
    filteredStatistics() {
      if (this.searchQuery) {
        return this.statistics.filter(statistic =>
          statistic.statisticKey.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
          statistic.enStatisticKey.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
          statistic.arLabel.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
          statistic.enLabel.toLowerCase().includes(this.searchQuery.toLowerCase())
        );
      }
      return this.statistics;
    },
    paginatedStatistics() {
      const start = (this.currentPage - 1) * this.perPage;
      const end = start + this.perPage;
      return this.filteredStatistics.slice(start, end);
    },
    totalPages() {
      return Math.ceil(this.filteredStatistics.length / this.perPage);
    },
  },
  created() {
    this.fetchStatistics();
  },
  methods: {
    async fetchStatistics() {
      this.loading = true;
      try {
        const response = await api.getPlatformStatistics();
        this.statistics = response.data;
      } catch (error) {
        this.toast.error(this.$t('Failed to load platform statistics'));
      } finally {
        this.loading = false;
      }
    },

    async handleSaveStatistic(updatedStatistic) {
      try {
        if (this.isEditing) {
          await api.updatePlatformStatistic(updatedStatistic.id, updatedStatistic);
          const index = this.statistics.findIndex(statistic => statistic.id === updatedStatistic.id);
          if (index !== -1) {
            this.statistics[index] = updatedStatistic;
          }
          this.toast.success(this.$t('Statistic updated successfully'));
        } else {
          const response = await api.createPlatformStatistic(updatedStatistic);
          this.statistics.push(response.data);
          this.toast.success(this.$t('Statistic created successfully'));
        }
        this.showModal = false;
        this.fetchStatistics(); // Refresh the list
      } catch (error) {
        this.toast.error(this.$t('Failed to save statistic'));
      }
    },

    openCreateModal() {
      this.isEditing = false;
      this.currentStatistic = {
        id: 0,
        statisticKey: '',
        enStatisticKey: '',
        value: 0,
        icon: '',
        enLabel: '',
        arLabel: '',
        isActive: true,
        displayOrder: 0
      };
      this.showModal = true;
    },

    editStatistic(statistic) {
      this.isEditing = true;
      this.currentStatistic = { ...statistic };
      this.showModal = true;
    },

    confirmDeleteStatistic(statisticId) {
      this.statisticToDelete = statisticId;
      this.showConfirmDelete = true;
    },

    async deleteStatistic() {
      try {
        await api.deletePlatformStatistic(this.statisticToDelete);
        this.statistics = this.statistics.filter(statistic => statistic.id !== this.statisticToDelete);
        this.toast.success(this.$t('Statistic deleted successfully'));
      } catch (error) {
        this.toast.error(this.$t('Failed to delete statistic'));
      } finally {
        this.showConfirmDelete = false;
        this.statisticToDelete = null;
      }
    },
  },
};
</script>
