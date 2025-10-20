<template>
  <div class="container mx-auto p-4">
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-2xl font-bold text-black dark:text-white">{{ $t("Team Members") }}</h1>
      <BaseButton @click="openCreateModal" variant="primary">
        <template #icon>
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path>
          </svg>
        </template>
        {{ $t("Add Team Member") }}
      </BaseButton>
    </div>

    <!-- Loading State -->
    <LoadingSpinner v-if="loading" center text="Loading team members..." />

    <!-- Team Members Grid -->
    <div v-else-if="teamMembers.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div
        v-for="member in teamMembers"
        :key="member.id"
        class="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
      >
        <!-- Image -->
        <div class="relative h-64 bg-gray-200 dark:bg-gray-700">
          <img
            v-if="member.imageUrl"
            :src="getImageUrl(member.imageUrl)"
            :alt="member.name"
            class="w-full h-full object-cover"
          />
          <div v-else class="w-full h-full flex items-center justify-center">
            <svg class="w-24 h-24 text-gray-400" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
              <path fill-rule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clip-rule="evenodd"></path>
            </svg>
          </div>
        </div>

        <!-- Content -->
        <div class="p-6">
          <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-2">
            {{ member.name }}
            <span v-if="member.enName" class="text-sm font-normal text-gray-500 dark:text-gray-400">
              ({{ member.enName }})
            </span>
          </h3>
          <p class="text-sm text-blue-600 dark:text-blue-400 font-medium mb-3">
            {{ member.title }}
            <span v-if="member.enTitle" class="block text-xs mt-1">{{ member.enTitle }}</span>
          </p>
          <p class="text-gray-700 dark:text-gray-300 text-sm line-clamp-3">{{ member.bio || member.enBio }}</p>
        </div>

        <!-- Actions -->
        <div class="px-6 pb-6 flex gap-2">
          <BaseButton @click="openEditModal(member)" variant="secondary" size="sm" class="flex-1">
            <template #icon>
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
              </svg>
            </template>
            {{ $t("Edit") }}
          </BaseButton>
          <BaseButton @click="confirmDelete(member)" variant="danger" size="sm" class="flex-1">
            <template #icon>
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
              </svg>
            </template>
            {{ $t("Delete") }}
          </BaseButton>
        </div>
      </div>
    </div>

    <!-- Empty State -->
    <div v-else class="text-center py-12">
      <svg class="mx-auto h-24 w-24 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
      </svg>
      <h3 class="mt-2 text-lg font-medium text-gray-900 dark:text-white">{{ $t("No team members") }}</h3>
      <p class="mt-1 text-sm text-gray-500 dark:text-gray-400">{{ $t("Get started by adding a new team member.") }}</p>
    </div>

    <!-- Create/Edit Modal -->
    <div
      v-if="showModal"
      class="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto overflow-x-hidden bg-gray-900 bg-opacity-50"
      @click.self="closeModal"
    >
      <div class="relative p-4 w-full max-w-2xl">
        <!-- Modal content -->
        <div class="relative bg-white rounded-lg shadow dark:bg-gray-700">
          <!-- Modal header -->
          <div class="flex items-center justify-between p-4 md:p-5 border-b rounded-t dark:border-gray-600">
            <h3 class="text-xl font-semibold text-gray-900 dark:text-white">
              {{ isEditMode ? $t("Edit Team Member") : $t("Add Team Member") }}
            </h3>
            <button
              @click="closeModal"
              type="button"
              class="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm w-8 h-8 ms-auto inline-flex justify-center items-center dark:hover:bg-gray-600 dark:hover:text-white"
            >
              <svg class="w-3 h-3" fill="none" viewBox="0 0 14 14" xmlns="http://www.w3.org/2000/svg">
                <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"/>
              </svg>
            </button>
          </div>

          <!-- Modal body -->
          <form @submit.prevent="handleSubmit" class="p-4 md:p-5">
            <div class="space-y-4">
              <!-- Arabic Name -->
              <div>
                <label for="name" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                  {{ $t("Arabic Name") }} <span class="text-red-500">*</span>
                </label>
                <input
                  v-model="formData.name"
                  type="text"
                  id="name"
                  required
                  class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white"
                  placeholder="محمد أحمد"
                />
              </div>

              <!-- English Name -->
              <div>
                <label for="enName" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                  {{ $t("English Name") }} <span class="text-red-500">*</span>
                </label>
                <input
                  v-model="formData.enName"
                  type="text"
                  id="enName"
                  required
                  class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white"
                  placeholder="John Doe"
                />
              </div>

              <!-- Arabic Title -->
              <div>
                <label for="title" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                  {{ $t("Arabic Title") }} <span class="text-red-500">*</span>
                </label>
                <input
                  v-model="formData.title"
                  type="text"
                  id="title"
                  required
                  class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white"
                  placeholder="المدير التنفيذي والمؤسس"
                />
              </div>

              <!-- English Title -->
              <div>
                <label for="enTitle" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                  {{ $t("English Title") }} <span class="text-red-500">*</span>
                </label>
                <input
                  v-model="formData.enTitle"
                  type="text"
                  id="enTitle"
                  required
                  class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white"
                  placeholder="CEO & Founder"
                />
              </div>

              <!-- Image URL -->
              <div>
                <label for="imageUrl" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                  {{ $t("Image URL") }}
                </label>
                <input
                  v-model="formData.imageUrl"
                  type="text"
                  id="imageUrl"
                  class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white"
                  placeholder="/uploads/team/member.jpg"
                />
                <div v-if="formData.imageUrl" class="mt-2">
                  <img :src="getImageUrl(formData.imageUrl)" alt="Preview" class="h-32 w-32 object-cover rounded-lg" />
                </div>
              </div>

              <!-- Arabic Bio -->
              <div>
                <label for="bio" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                  {{ $t("Arabic Bio") }}
                </label>
                <textarea
                  v-model="formData.bio"
                  id="bio"
                  rows="4"
                  class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white"
                  placeholder="السيرة الذاتية أو الوصف بالعربية..."
                ></textarea>
              </div>

              <!-- English Bio -->
              <div>
                <label for="enBio" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                  {{ $t("English Bio") }}
                </label>
                <textarea
                  v-model="formData.enBio"
                  id="enBio"
                  rows="4"
                  class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white"
                  placeholder="Brief biography or description in English..."
                ></textarea>
              </div>
            </div>

            <!-- Modal footer -->
            <div class="flex justify-end gap-3 mt-6">
              <BaseButton @click="closeModal" type="button" variant="secondary">
                {{ $t("Cancel") }}
              </BaseButton>
              <BaseButton type="submit" variant="primary" :disabled="saving">
                <template #icon v-if="saving">
                  <svg class="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                </template>
                {{ saving ? $t("Saving...") : $t("Save") }}
              </BaseButton>
            </div>
          </form>
        </div>
      </div>
    </div>

    <!-- Delete Confirmation Modal -->
    <div
      v-if="showDeleteModal"
      class="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto overflow-x-hidden bg-gray-900 bg-opacity-50"
      @click.self="showDeleteModal = false"
    >
      <div class="relative p-4 w-full max-w-md">
        <div class="relative bg-white rounded-lg shadow dark:bg-gray-700">
          <div class="p-6 text-center">
            <svg class="mx-auto mb-4 text-gray-400 w-12 h-12 dark:text-gray-200" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
            <h3 class="mb-5 text-lg font-normal text-gray-500 dark:text-gray-400">
              {{ $t("Are you sure you want to delete this team member?") }}
            </h3>
            <div class="flex justify-center gap-4">
              <BaseButton @click="handleDelete" variant="danger" :disabled="deleting">
                {{ deleting ? $t("Deleting...") : $t("Yes, delete") }}
              </BaseButton>
              <BaseButton @click="showDeleteModal = false" variant="secondary">
                {{ $t("Cancel") }}
              </BaseButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import BaseButton from '@/components/BaseButton.vue';
import LoadingSpinner from '@/components/LoadingSpinner.vue';
import api from '@/services/api';
import { useToast } from 'vue-toastification';
import { getImageUrl } from '@/utils/imageHelper';

export default {
  name: 'AdminTeamMembers',
  components: {
    BaseButton,
    LoadingSpinner
  },
  setup() {
    const toast = useToast();
    return { toast };
  },
  data() {
    return {
      loading: false,
      saving: false,
      deleting: false,
      teamMembers: [],
      showModal: false,
      showDeleteModal: false,
      isEditMode: false,
      memberToDelete: null,
      formData: {
        id: null,
        name: '',
        enName: '',
        title: '',
        enTitle: '',
        imageUrl: '',
        bio: '',
        enBio: ''
      }
    };
  },
  created() {
    this.fetchTeamMembers();
  },
  methods: {
    async fetchTeamMembers() {
      this.loading = true;
      try {
        const response = await api.getTeamMembers();
        this.teamMembers = response.data;
      } catch (error) {
        console.error('Error fetching team members:', error);
        this.toast.error(this.$t('Failed to load team members'));
      } finally {
        this.loading = false;
      }
    },

    openCreateModal() {
      this.isEditMode = false;
      this.resetForm();
      this.showModal = true;
    },

    openEditModal(member) {
      this.isEditMode = true;
      this.formData = { ...member };
      this.showModal = true;
    },

    closeModal() {
      this.showModal = false;
      this.resetForm();
    },

    resetForm() {
      this.formData = {
        id: null,
        name: '',
        enName: '',
        title: '',
        enTitle: '',
        imageUrl: '',
        bio: '',
        enBio: ''
      };
    },

    async handleSubmit() {
      this.saving = true;
      try {
        if (this.isEditMode) {
          await api.updateTeamMember(this.formData.id, this.formData);
          this.toast.success(this.$t('Team member updated successfully!'));
        } else {
          await api.createTeamMember(this.formData);
          this.toast.success(this.$t('Team member created successfully!'));
        }
        this.closeModal();
        await this.fetchTeamMembers();
      } catch (error) {
        console.error('Error saving team member:', error);
        this.toast.error(this.$t('Failed to save team member'));
      } finally {
        this.saving = false;
      }
    },

    confirmDelete(member) {
      this.memberToDelete = member;
      this.showDeleteModal = true;
    },

    async handleDelete() {
      this.deleting = true;
      try {
        await api.deleteTeamMember(this.memberToDelete.id);
        this.toast.success(this.$t('Team member deleted successfully!'));
        this.showDeleteModal = false;
        this.memberToDelete = null;
        await this.fetchTeamMembers();
      } catch (error) {
        console.error('Error deleting team member:', error);
        this.toast.error(this.$t('Failed to delete team member'));
      } finally {
        this.deleting = false;
      }
    },

    getImageUrl
  }
};
</script>

<style scoped>
.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
