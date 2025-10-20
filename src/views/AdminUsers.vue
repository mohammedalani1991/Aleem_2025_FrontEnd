<template>
  <div class="space-y-6">
    <!-- Page Header -->
    <div>
      <h1 class="text-2xl font-bold text-gray-900 dark:text-white">{{ $t("Manage Users") }}</h1>
      <p class="text-sm text-gray-600 dark:text-gray-400 mt-1">
        {{ $t("View and manage all system users") }}
      </p>
    </div>

    <!-- Statistics Cards -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border-l-4 border-blue-500">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm font-medium text-gray-600 dark:text-gray-400">{{ $t("Total Users") }}</p>
            <p class="text-3xl font-bold text-gray-900 dark:text-white mt-2">
              {{ totalUsers }}
            </p>
          </div>
          <svg class="w-12 h-12 text-blue-600 dark:text-blue-400" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z"></path>
          </svg>
        </div>
      </div>

      <div class="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border-l-4 border-green-500">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm font-medium text-gray-600 dark:text-gray-400">{{ $t("Active Users") }}</p>
            <p class="text-3xl font-bold text-gray-900 dark:text-white mt-2">
              {{ activeUsers }}
            </p>
          </div>
          <svg class="w-12 h-12 text-green-600 dark:text-green-400" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
          </svg>
        </div>
      </div>

      <div class="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border-l-4 border-red-500">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm font-medium text-gray-600 dark:text-gray-400">{{ $t("Inactive Users") }}</p>
            <p class="text-3xl font-bold text-gray-900 dark:text-white mt-2">
              {{ inactiveUsers }}
            </p>
          </div>
          <svg class="w-12 h-12 text-red-600 dark:text-red-400" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd"></path>
          </svg>
        </div>
      </div>

      <div class="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border-l-4 border-purple-500">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm font-medium text-gray-600 dark:text-gray-400">{{ $t("New Users This Month") }}</p>
            <p class="text-3xl font-bold text-gray-900 dark:text-white mt-2">
              {{ newUsersThisMonth }}
            </p>
          </div>
          <svg class="w-12 h-12 text-purple-600 dark:text-purple-400" fill="currentColor" viewBox="0 0 20 20">
            <path d="M8 9a3 3 0 100-6 3 3 0 000 6zM8 11a6 6 0 016 6H2a6 6 0 016-6zM16 7a1 1 0 10-2 0v1h-1a1 1 0 100 2h1v1a1 1 0 102 0v-1h1a1 1 0 100-2h-1V7z"></path>
          </svg>
        </div>
      </div>
    </div>

    <!-- Search and Filter -->
    <div class="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4">
      <div class="flex flex-col md:flex-row gap-4">
        <!-- Search Input -->
        <div class="flex-1">
          <label for="search" class="sr-only">{{ $t("Search") }}</label>
          <div class="relative">
            <div class="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <svg class="w-5 h-5 text-gray-500 dark:text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clip-rule="evenodd"></path>
              </svg>
            </div>
            <input
              v-model="searchQuery"
              @input="debouncedSearch"
              type="text"
              id="search"
              :placeholder="$t('Search by name, email, or username...')"
              class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full pl-10 p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
            />
          </div>
        </div>

        <!-- Refresh Button -->
        <button
          @click="fetchUsers"
          class="px-4 py-2 text-sm font-medium text-gray-700 bg-white dark:bg-gray-700 dark:text-gray-300 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-600"
        >
          <svg class="w-4 h-4 inline-block mr-2" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clip-rule="evenodd"></path>
          </svg>
          {{ $t("Refresh") }}
        </button>
      </div>
    </div>

    <!-- Users Table -->
    <div class="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
      <!-- Loading State -->
      <div v-if="loading" class="text-center py-12">
        <svg class="animate-spin h-10 w-10 mx-auto text-blue-600" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <p class="text-gray-600 dark:text-gray-400 mt-4">{{ $t("Loading users...") }}</p>
      </div>

      <!-- Empty State -->
      <div v-else-if="users.length === 0" class="text-center py-12">
        <svg class="w-16 h-16 mx-auto text-gray-400 dark:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path>
        </svg>
        <p class="text-gray-600 dark:text-gray-400 mt-4">{{ $t("No users found") }}</p>
      </div>

      <!-- Table -->
      <div v-else class="overflow-x-auto">
        <table class="w-full text-sm text-left text-gray-500 dark:text-gray-400">
          <thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr>
              <th scope="col" class="px-6 py-3">{{ $t("Name") }}</th>
              <th scope="col" class="px-6 py-3">{{ $t("Email") }}</th>
              <th scope="col" class="px-6 py-3">{{ $t("Username") }}</th>
              <th scope="col" class="px-6 py-3">{{ $t("Phone") }}</th>
              <th scope="col" class="px-6 py-3">{{ $t("Status") }}</th>
              <th scope="col" class="px-6 py-3">{{ $t("Registration Date") }}</th>
              <th scope="col" class="px-6 py-3">{{ $t("Actions") }}</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="user in users"
              :key="user.id"
              class="border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700"
            >
              <td class="px-6 py-4 font-medium text-gray-900 dark:text-white whitespace-nowrap">
                {{ user.name || 'N/A' }}
              </td>
              <td class="px-6 py-4">{{ user.email }}</td>
              <td class="px-6 py-4">{{ user.id }}</td>
              <td class="px-6 py-4">{{ user.phoneNumber || 'N/A' }}</td>
              <td class="px-6 py-4">
                <span
                  :class="[
                    'px-2 py-1 text-xs font-semibold rounded-full',
                    user.status === 1 ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300' :
                    'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300'
                  ]"
                >
                  {{ getStatusText(user.status) }}
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                {{ formatDate(user.regDate) }}
              </td>
              <td class="px-6 py-4">
                <div class="flex items-center gap-2">
                  <!-- View Details Button -->
                  <button
                    @click="viewUserDetails(user.id)"
                    class="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
                    :title="$t('View Details')"
                  >
                    <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10 12a2 2 0 100-4 2 2 0 000 4z"></path>
                      <path fill-rule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clip-rule="evenodd"></path>
                    </svg>
                  </button>

                  <!-- Edit Button -->
                  <button
                    @click="editUser(user.id)"
                    class="text-green-600 hover:text-green-800 dark:text-green-400 dark:hover:text-green-300"
                    :title="$t('Edit User')"
                  >
                    <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z"></path>
                    </svg>
                  </button>

                  <!-- Toggle Status Button -->
                  <button
                    @click="confirmToggleStatus(user.id, user.status)"
                    :class="[
                      'hover:scale-110 transition-transform',
                      user.status === 1 ? 'text-red-600 dark:text-red-400' : 'text-green-600 dark:text-green-400'
                    ]"
                    :title="user.status === 1 ? $t('Deactivate User') : $t('Activate User')"
                  >
                    <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM7 9a1 1 0 000 2h6a1 1 0 100-2H7z" clip-rule="evenodd"></path>
                    </svg>
                  </button>

                  <!-- Delete Button -->
                  <button
                    @click="confirmDeleteUser(user.id, user.name)"
                    class="text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300"
                    :title="$t('Delete User')"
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
      <div v-if="totalUsers > pageSize" class="px-6 py-4 border-t border-gray-200 dark:border-gray-700">
        <div class="flex items-center justify-between">
          <div class="text-sm text-gray-700 dark:text-gray-400">
            {{ $t("Showing") }} {{ (currentPage - 1) * pageSize + 1 }} {{ $t("to") }} {{ Math.min(currentPage * pageSize, totalUsers) }} {{ $t("of") }} {{ totalUsers }} {{ $t("users") }}
          </div>
          <div class="flex gap-2">
            <button
              @click="changePage(currentPage - 1)"
              :disabled="currentPage === 1"
              class="px-3 py-1 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed dark:bg-gray-800 dark:text-gray-300 dark:border-gray-600 dark:hover:bg-gray-700"
            >
              {{ $t("Previous") }}
            </button>
            <span class="px-3 py-1 text-sm text-gray-700 dark:text-gray-300">
              {{ $t("Page") }} {{ currentPage }} {{ $t("of") }} {{ totalPages }}
            </span>
            <button
              @click="changePage(currentPage + 1)"
              :disabled="currentPage === totalPages"
              class="px-3 py-1 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed dark:bg-gray-800 dark:text-gray-300 dark:border-gray-600 dark:hover:bg-gray-700"
            >
              {{ $t("Next") }}
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- View User Details Modal -->
    <div
      v-if="selectedUser"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50"
      @click.self="selectedUser = null"
    >
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        <div class="p-6">
          <div class="flex items-center justify-between mb-4">
            <h3 class="text-xl font-bold text-gray-900 dark:text-white">{{ $t("User Details") }}</h3>
            <button
              @click="selectedUser = null"
              class="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
            >
              <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd"></path>
              </svg>
            </button>
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{{ $t("Arabic Name") }}</label>
              <p class="text-gray-900 dark:text-white">{{ selectedUser.arName || 'N/A' }}</p>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{{ $t("English Name") }}</label>
              <p class="text-gray-900 dark:text-white">{{ selectedUser.enName || 'N/A' }}</p>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{{ $t("Email") }}</label>
              <p class="text-gray-900 dark:text-white">{{ selectedUser.email }}</p>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{{ $t("Phone Number") }}</label>
              <p class="text-gray-900 dark:text-white">{{ selectedUser.phoneNumber || 'N/A' }}</p>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{{ $t("Username") }}</label>
              <p class="text-gray-900 dark:text-white">{{ selectedUser.userName }}</p>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{{ $t("Gender") }}</label>
              <p class="text-gray-900 dark:text-white">{{ getGenderText(selectedUser.gender) }}</p>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{{ $t("Date of Birth") }}</label>
              <p class="text-gray-900 dark:text-white">{{ formatDate(selectedUser.dateofBirth) }}</p>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{{ $t("Registration Date") }}</label>
              <p class="text-gray-900 dark:text-white">{{ formatDate(selectedUser.regDate) }}</p>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{{ $t("Last Login") }}</label>
              <p class="text-gray-900 dark:text-white">{{ formatDate(selectedUser.lastLogin) }}</p>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{{ $t("Status") }}</label>
              <span
                :class="[
                  'px-2 py-1 text-xs font-semibold rounded-full',
                  selectedUser.status === 1 ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300' :
                  'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300'
                ]"
              >
                {{ getStatusText(selectedUser.status) }}
              </span>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{{ $t("Balance") }}</label>
              <p class="text-gray-900 dark:text-white">{{ selectedUser.balance }} {{ $t("SAR") }}</p>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{{ $t("Visitors") }}</label>
              <p class="text-gray-900 dark:text-white">{{ selectedUser.visitors }}</p>
            </div>

            <div class="col-span-2">
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{{ $t("Summary") }}</label>
              <p class="text-gray-900 dark:text-white whitespace-pre-wrap">{{ selectedUser.summary || 'N/A' }}</p>
            </div>

            <div class="col-span-2">
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{{ $t("Roles") }}</label>
              <div v-if="userRoles.length > 0" class="flex flex-wrap gap-2">
                <span
                  v-for="role in userRoles"
                  :key="role"
                  class="px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
                >
                  {{ role }}
                </span>
              </div>
              <p v-else class="text-gray-500 dark:text-gray-400">{{ $t("No roles assigned") }}</p>
            </div>
          </div>

          <div class="flex gap-3 mt-6">
            <button
              @click="editUser(selectedUser.id); selectedUser = null"
              class="flex-1 px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700"
            >
              {{ $t("Edit User") }}
            </button>
            <button
              @click="confirmToggleStatus(selectedUser.id, selectedUser.status); selectedUser = null"
              :class="[
                'flex-1 px-4 py-2 text-sm font-medium text-white rounded-lg',
                selectedUser.status === 1 ? 'bg-red-600 hover:bg-red-700' : 'bg-green-600 hover:bg-green-700'
              ]"
            >
              {{ selectedUser.status === 1 ? $t("Deactivate User") : $t("Activate User") }}
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Edit User Modal -->
    <div
      v-if="editingUser"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50"
      @click.self="cancelEdit"
    >
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div class="p-6">
          <div class="flex items-center justify-between mb-4">
            <h3 class="text-xl font-bold text-gray-900 dark:text-white">{{ $t("Edit User") }}</h3>
            <button
              @click="cancelEdit"
              class="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
            >
              <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd"></path>
              </svg>
            </button>
          </div>

          <form @submit.prevent="saveUser" class="space-y-4">
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {{ $t("Arabic Name") }}
                </label>
                <input
                  v-model="editForm.arName"
                  type="text"
                  class="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {{ $t("English Name") }}
                </label>
                <input
                  v-model="editForm.enName"
                  type="text"
                  class="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {{ $t("Email") }}
                </label>
                <input
                  v-model="editForm.email"
                  type="email"
                  class="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {{ $t("Phone Number") }}
                </label>
                <input
                  v-model="editForm.phoneNumber"
                  type="tel"
                  class="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              <div class="col-span-2">
                <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {{ $t("Summary") }}
                </label>
                <textarea
                  v-model="editForm.summary"
                  rows="3"
                  class="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-blue-500 focus:border-blue-500"
                ></textarea>
              </div>
            </div>

            <div class="flex gap-3 mt-6">
              <button
                type="submit"
                :disabled="saving"
                class="flex-1 px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:opacity-50"
              >
                {{ saving ? $t("Saving...") : $t("Save Changes") }}
              </button>
              <button
                type="button"
                @click="cancelEdit"
                class="flex-1 px-4 py-2 text-sm font-medium text-gray-700 bg-white dark:bg-gray-700 dark:text-gray-300 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-600"
              >
                {{ $t("Cancel") }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>

    <!-- Confirm Delete Modal -->
    <div
      v-if="showConfirmDelete"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50"
      @click.self="showConfirmDelete = false"
    >
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-md w-full p-6">
        <h3 class="text-lg font-bold text-gray-900 dark:text-white mb-4">{{ $t("Delete User") }}</h3>
        <p class="text-gray-600 dark:text-gray-400 mb-6">
          {{ $t("Are you sure you want to delete") }} <strong>{{ userToDelete.name }}</strong>? {{ $t("This action cannot be undone.") }}
        </p>
        <div class="flex gap-3">
          <button
            @click="deleteUser"
            class="flex-1 px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700"
          >
            {{ $t("Delete") }}
          </button>
          <button
            @click="showConfirmDelete = false"
            class="flex-1 px-4 py-2 text-sm font-medium text-gray-700 bg-white dark:bg-gray-700 dark:text-gray-300 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-600"
          >
            {{ $t("Cancel") }}
          </button>
        </div>
      </div>
    </div>

    <!-- Confirm Toggle Status Modal -->
    <div
      v-if="showConfirmToggleStatus"
      class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50"
      @click.self="showConfirmToggleStatus = false"
    >
      <div class="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-md w-full p-6">
        <h3 class="text-lg font-bold text-gray-900 dark:text-white mb-4">
          {{ userToToggle.status === 1 ? $t("Deactivate User") : $t("Activate User") }}
        </h3>
        <p class="text-gray-600 dark:text-gray-400 mb-6">
          {{ userToToggle.status === 1 ? $t("Are you sure you want to deactivate this user?") : $t("Are you sure you want to activate this user?") }}
        </p>
        <div class="flex gap-3">
          <button
            @click="toggleStatus"
            :class="[
              'flex-1 px-4 py-2 text-sm font-medium text-white rounded-lg',
              userToToggle.status === 1 ? 'bg-red-600 hover:bg-red-700' : 'bg-green-600 hover:bg-green-700'
            ]"
          >
            {{ userToToggle.status === 1 ? $t("Deactivate") : $t("Activate") }}
          </button>
          <button
            @click="showConfirmToggleStatus = false"
            class="flex-1 px-4 py-2 text-sm font-medium text-gray-700 bg-white dark:bg-gray-700 dark:text-gray-300 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-600"
          >
            {{ $t("Cancel") }}
          </button>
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
  name: 'AdminUsers',
  setup() {
    const loading = ref(true);
    const saving = ref(false);
    const users = ref([]);
    const searchQuery = ref('');
    const currentPage = ref(1);
    const pageSize = ref(10);
    const totalUsers = ref(0);
    const selectedUser = ref(null);
    const editingUser = ref(null);
    const editForm = ref({});
    const showConfirmDelete = ref(false);
    const showConfirmToggleStatus = ref(false);
    const userToDelete = ref({});
    const userToToggle = ref({});
    const userRoles = ref([]);

    // Statistics
    const activeUsers = ref(0);
    const inactiveUsers = ref(0);
    const newUsersThisMonth = ref(0);

    const totalPages = computed(() => Math.ceil(totalUsers.value / pageSize.value));

    let searchTimeout = null;

    const debouncedSearch = () => {
      clearTimeout(searchTimeout);
      searchTimeout = setTimeout(() => {
        currentPage.value = 1;
        fetchUsers();
      }, 500);
    };

    const fetchUsers = async () => {
      loading.value = true;
      try {
        const response = await api.getAllUsers(currentPage.value, pageSize.value, searchQuery.value);
        const result = response.data.result;
        users.value = result.users || [];
        totalUsers.value = result.totalCount || 0;

        // Calculate statistics (simplified - you might want to fetch this from backend)
        activeUsers.value = users.value.filter(u => u.status === 1).length;
        inactiveUsers.value = users.value.filter(u => u.status !== 1).length;

        const oneMonthAgo = new Date();
        oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1);
        newUsersThisMonth.value = users.value.filter(u =>
          new Date(u.regDate) > oneMonthAgo
        ).length;
      } catch (err) {
        console.error('Error fetching users:', err);
        showToast.error('Failed to load users');
      } finally {
        loading.value = false;
      }
    };

    const changePage = (page) => {
      if (page >= 1 && page <= totalPages.value) {
        currentPage.value = page;
        fetchUsers();
      }
    };

    const viewUserDetails = async (userId) => {
      try {
        const response = await api.getUserById(userId);
        selectedUser.value = response.data.result;

        // Fetch user roles
        const rolesResponse = await api.getUserRolesById(userId);
        userRoles.value = rolesResponse.data.result || [];
      } catch (err) {
        console.error('Error fetching user details:', err);
        showToast.error('Failed to load user details');
      }
    };

    const editUser = async (userId) => {
      try {
        const response = await api.getUserById(userId);
        editingUser.value = response.data.result;
        editForm.value = {
          arName: editingUser.value.arName,
          enName: editingUser.value.enName,
          email: editingUser.value.email,
          phoneNumber: editingUser.value.phoneNumber,
          summary: editingUser.value.summary
        };
      } catch (err) {
        console.error('Error fetching user for edit:', err);
        showToast.error('Failed to load user data');
      }
    };

    const cancelEdit = () => {
      editingUser.value = null;
      editForm.value = {};
    };

    const saveUser = async () => {
      saving.value = true;
      try {
        await api.updateUser(editingUser.value.id, editForm.value);
        showToast.success('User updated successfully');
        editingUser.value = null;
        editForm.value = {};
        await fetchUsers();
      } catch (err) {
        console.error('Error updating user:', err);
        showToast.error(err.response?.data?.message || 'Failed to update user');
      } finally {
        saving.value = false;
      }
    };

    const confirmDeleteUser = (userId, userName) => {
      userToDelete.value = { id: userId, name: userName };
      showConfirmDelete.value = true;
    };

    const deleteUser = async () => {
      try {
        await api.deleteUser(userToDelete.value.id);
        showToast.success('User deleted successfully');
        showConfirmDelete.value = false;
        await fetchUsers();
      } catch (err) {
        console.error('Error deleting user:', err);
        showToast.error('Failed to delete user');
      }
    };

    const confirmToggleStatus = (userId, status) => {
      userToToggle.value = { id: userId, status };
      showConfirmToggleStatus.value = true;
    };

    const toggleStatus = async () => {
      try {
        await api.toggleUserStatus(userToToggle.value.id);
        const action = userToToggle.value.status === 1 ? 'deactivated' : 'activated';
        showToast.success(`User ${action} successfully`);
        showConfirmToggleStatus.value = false;
        await fetchUsers();
      } catch (err) {
        console.error('Error toggling user status:', err);
        showToast.error('Failed to update user status');
      }
    };

    const getStatusText = (status) => {
      return status === 1 ? 'Active' : 'Inactive';
    };

    const getGenderText = (gender) => {
      const genderMap = {
        0: 'Unknown',
        1: 'Male',
        2: 'Female'
      };
      return genderMap[gender] || 'Unknown';
    };

    const formatDate = (dateString) => {
      if (!dateString) return 'N/A';
      return new Date(dateString).toLocaleDateString();
    };

    onMounted(() => {
      fetchUsers();
    });

    return {
      loading,
      saving,
      users,
      searchQuery,
      currentPage,
      pageSize,
      totalUsers,
      totalPages,
      selectedUser,
      editingUser,
      editForm,
      showConfirmDelete,
      showConfirmToggleStatus,
      userToDelete,
      userToToggle,
      userRoles,
      activeUsers,
      inactiveUsers,
      newUsersThisMonth,
      debouncedSearch,
      fetchUsers,
      changePage,
      viewUserDetails,
      editUser,
      cancelEdit,
      saveUser,
      confirmDeleteUser,
      deleteUser,
      confirmToggleStatus,
      toggleStatus,
      getStatusText,
      getGenderText,
      formatDate
    };
  }
};
</script>
