<template>
  <div class="space-y-6">
    <!-- Page Header -->
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <h1 class="text-2xl font-bold text-gray-900 dark:text-white">{{ $t("Contact Inquiries") }}</h1>
        <p class="text-sm text-gray-600 dark:text-gray-400 mt-1">
          {{ $t("Manage and respond to contact form submissions") }}
        </p>
      </div>
      <div class="flex items-center gap-2">
        <button
          @click="fetchInquiries"
          class="px-4 py-2 text-sm font-medium text-gray-700 bg-white dark:bg-gray-800 dark:text-gray-300 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700"
        >
          <svg class="w-4 h-4 inline-block mr-2" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clip-rule="evenodd"></path>
          </svg>
          {{ $t("Refresh") }}
        </button>
      </div>
    </div>

    <!-- Search and Filter -->
    <div class="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <!-- Search Input -->
        <div class="md:col-span-2">
          <label for="search" class="sr-only">{{ $t("Search") }}</label>
          <div class="relative">
            <div class="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <svg class="w-5 h-5 text-gray-500 dark:text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clip-rule="evenodd"></path>
              </svg>
            </div>
            <input
              v-model="searchQuery"
              type="text"
              id="search"
              :placeholder="$t('Search by name, email, or subject...')"
              class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full pl-10 p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
            />
          </div>
        </div>

        <!-- Status Filter -->
        <div>
          <label for="status-filter" class="sr-only">{{ $t("Filter by status") }}</label>
          <select
            v-model="statusFilter"
            id="status-filter"
            class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
          >
            <option value="all">{{ $t("All Statuses") }}</option>
            <option value="unread">{{ $t("Unread") }}</option>
            <option value="read">{{ $t("Read") }}</option>
            <option value="resolved">{{ $t("Resolved") }}</option>
          </select>
        </div>
      </div>
    </div>

    <!-- Inquiries Table -->
    <div class="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
      <!-- Loading State -->
      <div v-if="loading" class="text-center py-12">
        <svg class="animate-spin h-10 w-10 mx-auto text-blue-600" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <p class="text-gray-600 dark:text-gray-400 mt-4">{{ $t("Loading inquiries...") }}</p>
      </div>

      <!-- Empty State -->
      <div v-else-if="filteredInquiries.length === 0" class="text-center py-12">
        <svg class="w-16 h-16 mx-auto text-gray-400 dark:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"></path>
        </svg>
        <p class="text-gray-600 dark:text-gray-400 mt-4">{{ $t("No inquiries found") }}</p>
      </div>

      <!-- Table -->
      <div v-else class="overflow-x-auto">
        <table class="w-full text-sm text-left text-gray-500 dark:text-gray-400">
          <thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr>
              <th scope="col" class="px-6 py-3">{{ $t("Name") }}</th>
              <th scope="col" class="px-6 py-3">{{ $t("Email") }}</th>
              <th scope="col" class="px-6 py-3">{{ $t("Subject") }}</th>
              <th scope="col" class="px-6 py-3">{{ $t("Message") }}</th>
              <th scope="col" class="px-6 py-3">{{ $t("Date") }}</th>
              <th scope="col" class="px-6 py-3">{{ $t("Status") }}</th>
              <th scope="col" class="px-6 py-3">{{ $t("Actions") }}</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="inquiry in paginatedInquiries"
              :key="inquiry.id"
              :class="[
                'border-b dark:border-gray-700',
                !inquiry.isRead ? 'bg-blue-50 dark:bg-blue-900/10' : 'bg-white dark:bg-gray-800'
              ]"
            >
              <td class="px-6 py-4 font-medium text-gray-900 dark:text-white whitespace-nowrap">
                {{ inquiry.name }}
              </td>
              <td class="px-6 py-4">{{ inquiry.email }}</td>
              <td class="px-6 py-4">{{ inquiry.subject }}</td>
              <td class="px-6 py-4">
                <p class="max-w-xs truncate">{{ inquiry.message }}</p>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                {{ formatDate(inquiry.createdAt) }}
              </td>
              <td class="px-6 py-4">
                <span
                  :class="[
                    'px-2 py-1 text-xs font-semibold rounded-full',
                    getStatusClass(inquiry)
                  ]"
                >
                  {{ getStatusText(inquiry) }}
                </span>
              </td>
              <td class="px-6 py-4">
                <div class="flex items-center gap-2">
                  <!-- View Details Button -->
                  <button
                    @click="viewInquiry(inquiry)"
                    class="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
                    :title="$t('View Details')"
                  >
                    <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10 12a2 2 0 100-4 2 2 0 000 4z"></path>
                      <path fill-rule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clip-rule="evenodd"></path>
                    </svg>
                  </button>

                  <!-- Mark as Read/Unread -->
                  <button
                    v-if="!inquiry.isRead"
                    @click="markAsRead(inquiry.id)"
                    class="text-green-600 hover:text-green-800 dark:text-green-400 dark:hover:text-green-300"
                    :title="$t('Mark as Read')"
                  >
                    <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"></path>
                    </svg>
                  </button>

                  <!-- Mark as Resolved -->
                  <button
                    v-if="!inquiry.isResolved"
                    @click="markAsResolved(inquiry.id)"
                    class="text-purple-600 hover:text-purple-800 dark:text-purple-400 dark:hover:text-purple-300"
                    :title="$t('Mark as Resolved')"
                  >
                    <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fill-rule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
                    </svg>
                  </button>

                  <!-- Delete Button -->
                  <button
                    @click="deleteInquiry(inquiry.id)"
                    class="text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300"
                    :title="$t('Delete')"
                  >
                    <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fill-rule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clip-rule="evenodd"></path>
                    </svg>
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Pagination -->
      <div v-if="filteredInquiries.length > itemsPerPage" class="px-6 py-4 border-t border-gray-200 dark:border-gray-700">
        <div class="flex items-center justify-between">
          <div class="text-sm text-gray-700 dark:text-gray-400">
            {{ $t("Showing") }} {{ startIndex + 1 }} {{ $t("to") }} {{ Math.min(endIndex, filteredInquiries.length) }} {{ $t("of") }} {{ filteredInquiries.length }} {{ $t("results") }}
          </div>
          <div class="flex gap-2">
            <button
              @click="currentPage--"
              :disabled="currentPage === 1"
              class="px-3 py-1 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed dark:bg-gray-800 dark:text-gray-300 dark:border-gray-600 dark:hover:bg-gray-700"
            >
              {{ $t("Previous") }}
            </button>
            <button
              @click="currentPage++"
              :disabled="currentPage === totalPages"
              class="px-3 py-1 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed dark:bg-gray-800 dark:text-gray-300 dark:border-gray-600 dark:hover:bg-gray-700"
            >
              {{ $t("Next") }}
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- View Inquiry Modal -->
    <div
      v-if="selectedInquiry"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50"
      @click.self="selectedInquiry = null"
    >
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div class="p-6">
          <div class="flex items-center justify-between mb-4">
            <h3 class="text-xl font-bold text-gray-900 dark:text-white">{{ $t("Inquiry Details") }}</h3>
            <button
              @click="selectedInquiry = null"
              class="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
            >
              <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd"></path>
              </svg>
            </button>
          </div>

          <div class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{{ $t("Name") }}</label>
              <p class="text-gray-900 dark:text-white">{{ selectedInquiry.name }}</p>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{{ $t("Email") }}</label>
              <a :href="`mailto:${selectedInquiry.email}`" class="text-blue-600 hover:underline dark:text-blue-400">
                {{ selectedInquiry.email }}
              </a>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{{ $t("Subject") }}</label>
              <p class="text-gray-900 dark:text-white">{{ selectedInquiry.subject }}</p>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{{ $t("Message") }}</label>
              <p class="text-gray-900 dark:text-white whitespace-pre-wrap">{{ selectedInquiry.message }}</p>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{{ $t("Date") }}</label>
              <p class="text-gray-900 dark:text-white">{{ formatDate(selectedInquiry.createdAt) }}</p>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{{ $t("Status") }}</label>
              <span :class="['px-2 py-1 text-xs font-semibold rounded-full', getStatusClass(selectedInquiry)]">
                {{ getStatusText(selectedInquiry) }}
              </span>
            </div>
          </div>

          <div class="flex gap-3 mt-6">
            <a
              :href="`mailto:${selectedInquiry.email}?subject=Re: ${selectedInquiry.subject}`"
              class="flex-1 px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 text-center"
            >
              {{ $t("Reply via Email") }}
            </a>
            <button
              v-if="!selectedInquiry.isResolved"
              @click="markAsResolved(selectedInquiry.id); selectedInquiry = null"
              class="flex-1 px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-lg hover:bg-green-700"
            >
              {{ $t("Mark as Resolved") }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue';
import api from '@/services/api';
import { showToast } from '@/services/toastService';

export default {
  name: 'AdminInquiries',
  setup() {
    const loading = ref(true);
    const inquiries = ref([]);
    const searchQuery = ref('');
    const statusFilter = ref('all');
    const currentPage = ref(1);
    const itemsPerPage = 10;
    const selectedInquiry = ref(null);

    const fetchInquiries = async () => {
      loading.value = true;
      try {
        const response = await api.getContactInquiries();
        inquiries.value = response.data || [];
      } catch (err) {
        console.error('Error fetching inquiries:', err);
        if (err.response?.status === 404) {
          // Endpoint doesn't exist yet - show empty state instead of error
          inquiries.value = [];
        } else {
          showToast.error('Failed to load inquiries');
        }
      } finally {
        loading.value = false;
      }
    };

    const filteredInquiries = computed(() => {
      let filtered = inquiries.value;

      // Search filter
      if (searchQuery.value) {
        const query = searchQuery.value.toLowerCase();
        filtered = filtered.filter(inq =>
          inq.name.toLowerCase().includes(query) ||
          inq.email.toLowerCase().includes(query) ||
          inq.subject.toLowerCase().includes(query) ||
          inq.message.toLowerCase().includes(query)
        );
      }

      // Status filter
      if (statusFilter.value !== 'all') {
        if (statusFilter.value === 'unread') {
          filtered = filtered.filter(inq => !inq.isRead);
        } else if (statusFilter.value === 'read') {
          filtered = filtered.filter(inq => inq.isRead && !inq.isResolved);
        } else if (statusFilter.value === 'resolved') {
          filtered = filtered.filter(inq => inq.isResolved);
        }
      }

      return filtered;
    });

    const totalPages = computed(() => Math.ceil(filteredInquiries.value.length / itemsPerPage));
    const startIndex = computed(() => (currentPage.value - 1) * itemsPerPage);
    const endIndex = computed(() => startIndex.value + itemsPerPage);
    const paginatedInquiries = computed(() =>
      filteredInquiries.value.slice(startIndex.value, endIndex.value)
    );

    const getStatusClass = (inquiry) => {
      if (inquiry.isResolved) {
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      } else if (inquiry.isRead) {
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
      } else {
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300';
      }
    };

    const getStatusText = (inquiry) => {
      if (inquiry.isResolved) return 'Resolved';
      if (inquiry.isRead) return 'Read';
      return 'Unread';
    };

    const formatDate = (dateString) => {
      if (!dateString) return 'N/A';
      return new Date(dateString).toLocaleString();
    };

    const viewInquiry = (inquiry) => {
      selectedInquiry.value = inquiry;
      if (!inquiry.isRead) {
        markAsRead(inquiry.id);
      }
    };

    const markAsRead = async (id) => {
      try {
        await api.updateContactInquiry(id, { isRead: true });
        const inquiry = inquiries.value.find(inq => inq.id === id);
        if (inquiry) inquiry.isRead = true;
        showToast.success('Marked as read');
      } catch (err) {
        console.error('Error marking as read:', err);
        showToast.error('Failed to update inquiry');
      }
    };

    const markAsResolved = async (id) => {
      try {
        await api.updateContactInquiry(id, { isResolved: true, isRead: true });
        const inquiry = inquiries.value.find(inq => inq.id === id);
        if (inquiry) {
          inquiry.isResolved = true;
          inquiry.isRead = true;
        }
        showToast.success('Marked as resolved');
      } catch (err) {
        console.error('Error marking as resolved:', err);
        showToast.error('Failed to update inquiry');
      }
    };

    const deleteInquiry = async (id) => {
      if (!confirm('Are you sure you want to delete this inquiry?')) {
        return;
      }

      try {
        await api.deleteContactInquiry(id);
        inquiries.value = inquiries.value.filter(inq => inq.id !== id);
        showToast.success('Inquiry deleted successfully');
      } catch (err) {
        console.error('Error deleting inquiry:', err);
        showToast.error('Failed to delete inquiry');
      }
    };

    onMounted(() => {
      fetchInquiries();
    });

    return {
      loading,
      inquiries,
      searchQuery,
      statusFilter,
      currentPage,
      itemsPerPage,
      selectedInquiry,
      filteredInquiries,
      paginatedInquiries,
      totalPages,
      startIndex,
      endIndex,
      fetchInquiries,
      getStatusClass,
      getStatusText,
      formatDate,
      viewInquiry,
      markAsRead,
      markAsResolved,
      deleteInquiry
    };
  }
};
</script>
