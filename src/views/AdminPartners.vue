<template>
  <div class="container mx-auto p-4">
    <h1 class="text-2xl font-bold mb-4 text-black dark:text-white">{{ $t("Manage Partners") }}</h1>

    <!-- Search Input -->
    <input
      v-model="searchQuery"
      type="text"
      :placeholder="$t('Search partners by name...')"
      class="block mb-1 pt-2 ps-10 text-sm text-gray-900 border border-gray-300 rounded-lg w-80 bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
    />

    <!-- Partner Management -->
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
        {{ $t("New Partner") }}
      </BaseButton>

      <!-- Loading State -->
      <LoadingSpinner v-if="loading" center text="Loading partners..." />

      <!-- Table -->
      <div v-else-if="filteredPartners.length > 0" class="relative overflow-x-auto shadow-md sm:rounded-lg">
        <table class="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
          <thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr>
              <th scope="col" class="px-6 py-3">{{ $t("Logo") }}</th>
              <th scope="col" class="px-6 py-3">{{ $t("Name (Arabic)") }}</th>
              <th scope="col" class="px-6 py-3">{{ $t("Name (English)") }}</th>
              <th scope="col" class="px-6 py-3">{{ $t("Website") }}</th>
              <th scope="col" class="px-6 py-3">{{ $t("Display Order") }}</th>
              <th scope="col" class="px-6 py-3">{{ $t("Status") }}</th>
              <th scope="col" class="px-6 py-3">{{ $t("Actions") }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="partner in paginatedPartners" :key="partner.id" class="odd:bg-white odd:dark:bg-gray-900 even:bg-gray-50 even:dark:bg-gray-800 border-b dark:border-gray-700">
              <td class="px-6 py-4">
                <img v-if="partner.logoUrl" :src="partner.logoUrl" :alt="partner.name" class="w-16 h-16 object-contain rounded" />
                <span v-else class="text-gray-400">{{ $t("No logo") }}</span>
              </td>
              <td class="px-6 py-4 font-medium text-gray-900 dark:text-white">{{ partner.name }}</td>
              <td class="px-6 py-4">{{ partner.enName }}</td>
              <td class="px-6 py-4">
                <a v-if="partner.websiteUrl" :href="partner.websiteUrl" target="_blank" class="text-blue-600 hover:underline dark:text-blue-500">
                  {{ $t("Visit") }}
                </a>
                <span v-else class="text-gray-400">-</span>
              </td>
              <td class="px-6 py-4">{{ partner.displayOrder }}</td>
              <td class="px-6 py-4">
                <span :class="partner.isActive ? 'text-green-600 dark:text-green-500' : 'text-red-600 dark:text-red-500'">
                  {{ partner.isActive ? $t('Active') : $t('Inactive') }}
                </span>
              </td>
              <td class="px-6 py-4 space-x-2 rtl:space-x-reverse">
                <BaseButton @click="editPartner(partner)" variant="ghost" size="sm">
                  {{ $t("Edit") }}
                </BaseButton>
                <BaseButton @click="confirmDeletePartner(partner.id)" variant="ghost" size="sm" class="text-red-600 hover:text-red-700 dark:text-red-500">
                  {{ $t("Delete") }}
                </BaseButton>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Empty State -->
      <EmptyState
        v-if="!loading && filteredPartners.length === 0"
        :title="searchQuery ? $t('No partners found') : $t('No partners yet')"
        :description="searchQuery ? $t('Try adjusting your search terms') : $t('Get started by creating your first partner')"
        :action-text="searchQuery ? '' : $t('New Partner')"
        @action="openCreateModal"
      >
        <template #icon>
          <svg class="w-8 h-8 text-gray-400 dark:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
        </template>
      </EmptyState>

      <!-- Pagination -->
      <BasePagination
        v-if="filteredPartners.length > 0"
        :current-page="currentPage"
        :total-pages="totalPages"
        :total="filteredPartners.length"
        :per-page="perPage"
        @page-changed="currentPage = $event"
      />
    </section>

    <!-- Modals -->
    <PartnerModal
      :partner="currentPartner"
      :isEditMode="isEditing"
      v-if="showModal"
      @close="showModal = false"
      @save="handleSavePartner"
    />

    <!-- Confirm Delete Modal -->
    <ConfirmModal
      v-model="showConfirmDelete"
      :title="$t('Delete Partner')"
      :message="$t('Are you sure you want to delete this partner? This action cannot be undone.')"
      :confirm-text="$t('Delete')"
      :cancel-text="$t('Cancel')"
      @confirm="deletePartner"
      @cancel="showConfirmDelete = false"
    />
  </div>
</template>

<script>
import PartnerModal from '@/components/PartnerModal.vue';
import ConfirmModal from '@/components/ConfirmModal.vue';
import EmptyState from '@/components/EmptyState.vue';
import BaseButton from '@/components/BaseButton.vue';
import BasePagination from '@/components/BasePagination.vue';
import LoadingSpinner from '@/components/LoadingSpinner.vue';
import api from '@/services/api';
import { useToast } from 'vue-toastification';

export default {
  name: 'AdminPartnersView',
  components: {
    PartnerModal,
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
      partners: [],
      currentPage: 1,
      perPage: 10,
      showModal: false,
      currentPartner: {},
      isEditing: false,
      searchQuery: '',
      showConfirmDelete: false,
      partnerToDelete: null,
      loading: false,
    };
  },
  computed: {
    filteredPartners() {
      if (this.searchQuery) {
        return this.partners.filter(partner =>
          partner.name.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
          partner.enName.toLowerCase().includes(this.searchQuery.toLowerCase())
        );
      }
      return this.partners;
    },
    paginatedPartners() {
      const start = (this.currentPage - 1) * this.perPage;
      const end = start + this.perPage;
      return this.filteredPartners.slice(start, end);
    },
    totalPages() {
      return Math.ceil(this.filteredPartners.length / this.perPage);
    },
  },
  created() {
    this.fetchPartners();
  },
  methods: {
    async fetchPartners() {
      this.loading = true;
      try {
        const response = await api.getPartners();
        this.partners = response.data;
      } catch (error) {
        this.toast.error(this.$t('Failed to load partners'));
      } finally {
        this.loading = false;
      }
    },

    async handleSavePartner(partnerData) {
      try {
        if (this.isEditing) {
          // Update existing partner
          await api.updatePartner(partnerData.id, partnerData);
          this.toast.success(this.$t('Partner updated successfully'));
        } else {
          // Create new partner
          await api.createPartner(partnerData);
          this.toast.success(this.$t('Partner created successfully'));
        }

        this.showModal = false;
        await this.fetchPartners(); // Refresh the list
      } catch (error) {
        console.error('Error saving partner:', error);
        this.toast.error(this.$t('Failed to save partner'));
      }
    },

    openCreateModal() {
      this.isEditing = false;
      this.currentPartner = {
        id: 0,
        name: '',
        enName: '',
        logoUrl: '',
        websiteUrl: '',
        description: '',
        enDescription: '',
        isActive: true,
        displayOrder: 0
      };
      this.showModal = true;
    },

    editPartner(partner) {
      this.isEditing = true;
      this.currentPartner = { ...partner };
      this.showModal = true;
    },

    confirmDeletePartner(partnerId) {
      this.partnerToDelete = partnerId;
      this.showConfirmDelete = true;
    },

    async deletePartner() {
      try {
        await api.deletePartner(this.partnerToDelete);
        this.partners = this.partners.filter(partner => partner.id !== this.partnerToDelete);
        this.toast.success(this.$t('Partner deleted successfully'));
      } catch (error) {
        this.toast.error(this.$t('Failed to delete partner'));
      } finally {
        this.showConfirmDelete = false;
        this.partnerToDelete = null;
      }
    },
  },
};
</script>
