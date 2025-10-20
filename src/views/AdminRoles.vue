<template>
  <div class="container mx-auto p-4">
    <h1 class="text-2xl font-bold mb-4 text-black dark:text-white">{{ $t("Manage Roles") }}</h1>

    <!-- Access Denied -->
    <EmptyState
      v-if="!isAdmin"
      title="Access Denied"
      description="You do not have permission to view this page."
    >
      <template #icon>
        <svg class="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      </template>
    </EmptyState>

    <!-- Admin Content -->
    <div v-else>
      <!-- Loading State -->
      <LoadingSpinner v-if="loading" center text="Loading roles..." />

      <!-- Table -->
      <div v-else-if="roles.length > 0" class="relative overflow-x-auto shadow-md sm:rounded-lg mb-6">
        <table class="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
          <thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr>
              <th scope="col" class="px-6 py-3">{{ $t("Role Name") }}</th>
              <th scope="col" class="px-6 py-3">{{ $t("Action") }}</th>
              <th scope="col" class="px-6 py-3">{{ $t("Users in Role") }}</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="role in roles" :key="role.id" class="odd:bg-white odd:dark:bg-gray-900 even:bg-gray-50 even:dark:bg-gray-800 border-b dark:border-gray-700">
              <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                {{ role.name }}
              </th>
              <td class="px-6 py-4">
                <BaseButton
                  v-if="!role.hasUsers"
                  @click="confirmDeleteRole(role.id)"
                  variant="ghost"
                  size="sm"
                  class="text-red-600 hover:text-red-700 dark:text-red-500"
                >
                  {{ $t("Delete") }}
                </BaseButton>
                <span v-else class="text-gray-500 dark:text-gray-400 text-sm">
                  {{ $t("Cannot delete (Role in use)") }}
                </span>
              </td>
              <td class="px-6 py-4">
                <BaseButton
                  @click="toggleUsersInRole(role.name)"
                  variant="ghost"
                  size="sm"
                >
                  {{ selectedRole === role.name ? $t("Hide Users") : $t("Show Users") }}
                </BaseButton>

                <!-- Users List -->
                <div v-if="selectedRole === role.name" class="mt-4">
                  <LoadingSpinner v-if="loadingUsers" size="sm" text="Loading users..." />

                  <EmptyState
                    v-else-if="users.length === 0"
                    title="No users"
                    description="No users are assigned to this role yet"
                    class="py-4"
                  >
                    <template #icon>
                      <svg class="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                    </template>
                  </EmptyState>

                  <ul v-else class="space-y-2">
                    <li v-for="user in users" :key="user.id" class="flex items-center justify-between p-2 bg-gray-100 dark:bg-gray-700 rounded">
                      <span class="text-sm text-gray-900 dark:text-white">
                        {{ user.userName }} ({{ user.email }})
                      </span>
                      <BaseButton
                        @click="confirmRemoveUser(user.id, role.name, user.userName)"
                        variant="ghost"
                        size="xs"
                        class="text-red-600 hover:text-red-700 dark:text-red-500"
                      >
                        {{ $t("Remove") }}
                      </BaseButton>
                    </li>
                  </ul>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Empty State for Roles -->
      <EmptyState
        v-if="!loading && roles.length === 0"
        title="No roles"
        description="No roles available in the system"
      >
        <template #icon>
          <svg class="w-8 h-8 text-gray-400 dark:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
        </template>
      </EmptyState>

      <!-- Add User to Role Form -->
      <div v-if="roles.length > 0" class="mt-8 p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md">
        <h2 class="text-lg font-semibold mb-4 text-gray-900 dark:text-white">{{ $t("Add User to Role") }}</h2>
        <form @submit.prevent="addUserToRole" class="flex flex-wrap gap-4 items-end">
          <div class="flex-1 min-w-[200px]">
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {{ $t("User ID") }}
            </label>
            <input
              v-model="enteredUserId"
              :placeholder="$t('Enter User ID')"
              class="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div class="flex-1 min-w-[200px]">
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {{ $t("Role") }}
            </label>
            <select
              v-model="selectedRoleName"
              class="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-blue-500 focus:border-blue-500"
            >
              <option disabled value="">{{ $t("Select a role") }}</option>
              <option v-for="role in roles" :key="role.id" :value="role.name">{{ role.name }}</option>
            </select>
          </div>

          <BaseButton
            type="submit"
            variant="primary"
            :disabled="!enteredUserId.trim() || !selectedRoleName"
          >
            {{ $t("Add User") }}
          </BaseButton>
        </form>
      </div>
    </div>

    <!-- Confirm Delete Role Modal -->
    <ConfirmModal
      v-model="showConfirmDeleteRole"
      :title="$t('Delete Role')"
      :message="$t('Are you sure you want to delete this role? This action cannot be undone.')"
      :confirm-text="$t('Delete')"
      :cancel-text="$t('Cancel')"
      @confirm="deleteRole"
      @cancel="showConfirmDeleteRole = false"
    />

    <!-- Confirm Remove User Modal -->
    <ConfirmModal
      v-model="showConfirmRemoveUser"
      :title="$t('Remove User from Role')"
      :message="`Are you sure you want to remove ${userToRemoveName} from this role?`"
      :confirm-text="$t('Remove')"
      :cancel-text="$t('Cancel')"
      @confirm="removeUserFromRole"
      @cancel="showConfirmRemoveUser = false"
    />
  </div>
</template>

<script>
import ConfirmModal from '@/components/ConfirmModal.vue';
import EmptyState from '@/components/EmptyState.vue';
import BaseButton from '@/components/BaseButton.vue';
import LoadingSpinner from '@/components/LoadingSpinner.vue';
import { getUserRole } from '@/services/authService';
import api from '@/services/api';
import { useToast } from 'vue-toastification';

export default {
  components: {
    ConfirmModal,
    EmptyState,
    BaseButton,
    LoadingSpinner
  },
  setup() {
    const toast = useToast();
    return { toast };
  },
  data() {
    return {
      loading: true,
      loadingUsers: false,
      roles: [],
      users: [],
      selectedRole: null,
      enteredUserId: '',
      selectedRoleName: '',
      isAdmin: false,
      showConfirmDeleteRole: false,
      showConfirmRemoveUser: false,
      roleToDelete: null,
      userToRemove: null,
      roleToRemoveFrom: null,
      userToRemoveName: '',
    };
  },

  async created() {
    this.isAdmin = getUserRole() === 'Admins';
    if (this.isAdmin) {
      await this.getRoles();
    }
  },

  methods: {
    async getRoles() {
      this.loading = true;
      try {
        const response = await api.getRoles();
        this.roles = response.data;
      } catch (error) {
        this.toast.error('Failed to load roles');
      } finally {
        this.loading = false;
      }
    },

    async toggleUsersInRole(roleName) {
      if (this.selectedRole === roleName) {
        this.selectedRole = null;
        this.users = [];
      } else {
        await this.getUsersInRole(roleName);
      }
    },

    async getUsersInRole(roleName) {
      this.loadingUsers = true;
      try {
        const response = await api.getUsersInRole(roleName);
        this.users = response.data;
        this.selectedRole = roleName;
      } catch (error) {
        this.toast.error(`Failed to load users for role ${roleName}`);
      } finally {
        this.loadingUsers = false;
      }
    },

    async addUserToRole() {
      if (!this.enteredUserId.trim() || !this.selectedRoleName) {
        this.toast.warning('Please enter a user ID and select a role');
        return;
      }

      try {
        await api.addUserToRole(this.selectedRoleName, this.enteredUserId);
        this.toast.success('User added to role successfully');
        this.enteredUserId = '';
        if (this.selectedRole === this.selectedRoleName) {
          await this.getUsersInRole(this.selectedRoleName);
        }
      } catch (error) {
        this.toast.error('Failed to add user to role');
      }
    },

    confirmDeleteRole(roleId) {
      this.roleToDelete = roleId;
      this.showConfirmDeleteRole = true;
    },

    async deleteRole() {
      try {
        await api.deleteRole(this.roleToDelete);
        this.roles = this.roles.filter(role => role.id !== this.roleToDelete);
        this.toast.success('Role deleted successfully');
      } catch (error) {
        this.toast.error('Failed to delete role');
      } finally {
        this.showConfirmDeleteRole = false;
        this.roleToDelete = null;
      }
    },

    confirmRemoveUser(userId, roleName, userName) {
      this.userToRemove = userId;
      this.roleToRemoveFrom = roleName;
      this.userToRemoveName = userName;
      this.showConfirmRemoveUser = true;
    },

    async removeUserFromRole() {
      try {
        await api.removeUserFromRole(this.roleToRemoveFrom, this.userToRemove);
        await this.getUsersInRole(this.roleToRemoveFrom);
        this.toast.success('User removed from role successfully');
      } catch (error) {
        this.toast.error('Failed to remove user from role');
      } finally {
        this.showConfirmRemoveUser = false;
        this.userToRemove = null;
        this.roleToRemoveFrom = null;
        this.userToRemoveName = '';
      }
    }
  }
};
</script>
