<template>
    <div class="container mx-auto p-4">
        <h1 class="text-2xl font-bold mb-4 text-black dark:text-white">{{ $t("Manage Instructors") }}</h1>

        <!-- Search Input -->
        <input
            v-model="searchQuery"
            type="text"
            :placeholder="$t('Search instructors...')"
            class="block mb-1 pt-2 ps-10 text-sm text-gray-900 border border-gray-300 rounded-lg w-80 bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
        />

        <!-- Instructor Management -->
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
                {{ $t("Add Instructor") }}
            </BaseButton>

            <!-- Loading State -->
            <LoadingSpinner v-if="loading" center text="Loading instructors..." />

            <!-- Table -->
            <div v-else-if="paginatedInstructors.length > 0" class="relative overflow-x-auto shadow-md sm:rounded-lg">
                <table class="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                    <thead class="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                        <tr>
                            <th scope="col" class="px-6 py-3">{{ $t("Index") }}</th>
                            <th scope="col" class="px-6 py-3">{{ $t("Course ID") }}</th>
                            <th scope="col" class="px-6 py-3">{{ $t("Description") }}</th>
                            <th scope="col" class="px-6 py-3">{{ $t("User ID") }}</th>
                            <th scope="col" class="px-6 py-3">{{ $t("Actions") }}</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="instructor in paginatedInstructors" :key="instructor.id"
                            class="odd:bg-white odd:dark:bg-gray-900 even:bg-gray-50 even:dark:bg-gray-800 border-b dark:border-gray-700">
                            <th scope="row" class="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                                {{ instructor.indx }}
                            </th>
                            <td class="px-6 py-4">{{ instructor.courseId }}</td>
                            <td class="px-6 py-4">{{ instructor.description }}</td>
                            <td class="px-6 py-4">{{ instructor.applicationUserId }}</td>
                            <td class="px-6 py-4 space-x-2 rtl:space-x-reverse">
                                <BaseButton @click="editInstructor(instructor)" variant="ghost" size="sm">
                                    {{ $t("Edit") }}
                                </BaseButton>
                                <BaseButton @click="confirmDeleteInstructor(instructor.id)" variant="ghost" size="sm" class="text-red-600 hover:text-red-700 dark:text-red-500">
                                    {{ $t("Delete") }}
                                </BaseButton>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <!-- Empty State -->
            <EmptyState
                v-if="!loading && filteredInstructors.length === 0"
                :title="searchQuery ? 'No instructors found' : 'No instructors yet'"
                :description="searchQuery ? 'Try adjusting your search terms' : 'Get started by adding your first instructor'"
                :action-text="searchQuery ? '' : $t('Add Instructor')"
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
                v-if="filteredInstructors.length > 0"
                :current-page="currentPage"
                :total-pages="totalPages"
                :total="filteredInstructors.length"
                :per-page="perPage"
                @page-changed="currentPage = $event"
            />
        </section>

        <!-- Instructor Modal -->
        <InstructorModal
            v-if="showInstructorModal"
            :instructor="currentInstructor"
            :isEditMode="isEditing"
            @close="showInstructorModal = false"
            @save="saveInstructor"
        />

        <!-- Confirm Delete Modal -->
        <ConfirmModal
            v-model="showConfirmDelete"
            :title="$t('Delete Instructor')"
            :message="$t('Are you sure you want to delete this instructor? This action cannot be undone.')"
            :confirm-text="$t('Delete')"
            :cancel-text="$t('Cancel')"
            @confirm="deleteInstructor"
            @cancel="showConfirmDelete = false"
        />
    </div>
</template>

<script>
import InstructorModal from '../components/InstructorModal.vue';
import ConfirmModal from '@/components/ConfirmModal.vue';
import EmptyState from '@/components/EmptyState.vue';
import BaseButton from '@/components/BaseButton.vue';
import BasePagination from '@/components/BasePagination.vue';
import LoadingSpinner from '@/components/LoadingSpinner.vue';
import { ref, computed, onMounted } from 'vue';
import { useToast } from 'vue-toastification';
import api from '../services/api';

export default {
    components: {
        InstructorModal,
        ConfirmModal,
        EmptyState,
        BaseButton,
        BasePagination,
        LoadingSpinner
    },
    setup() {
        const toast = useToast();
        const showInstructorModal = ref(false);
        const isEditing = ref(false);
        const currentInstructor = ref({});
        const instructors = ref([]);
        const searchQuery = ref('');
        const showConfirmDelete = ref(false);
        const instructorToDelete = ref(null);
        const loading = ref(false);
        const currentPage = ref(1);
        const perPage = ref(10);

        // Load instructors from the API
        const loadInstructors = async () => {
            loading.value = true;
            try {
                const response = await api.getCourseInstructor();
                instructors.value = response.data;
            } catch (error) {
                toast.error('Failed to load instructors');
            } finally {
                loading.value = false;
            }
        };

        // Filtered list of instructors based on search query
        const filteredInstructors = computed(() => {
            return instructors.value.filter(instructor =>
                instructor.description.toLowerCase().includes(searchQuery.value.toLowerCase())
            );
        });

        // Paginated instructors
        const paginatedInstructors = computed(() => {
            const start = (currentPage.value - 1) * perPage.value;
            const end = start + perPage.value;
            return filteredInstructors.value.slice(start, end);
        });

        // Total pages
        const totalPages = computed(() => {
            return Math.ceil(filteredInstructors.value.length / perPage.value);
        });

        // Open create modal
        const openCreateModal = () => {
            isEditing.value = false;
            currentInstructor.value = {};
            showInstructorModal.value = true;
        };

        // Edit instructor
        const editInstructor = (instructor) => {
            currentInstructor.value = { ...instructor };
            isEditing.value = true;
            showInstructorModal.value = true;
        };

        // Save instructor (create or update)
        const saveInstructor = async (instructor) => {
            try {
                if (isEditing.value) {
                    await api.updateCourseInstructor(instructor);
                    const index = instructors.value.findIndex(i => i.id === instructor.id);
                    instructors.value[index] = instructor;
                    toast.success('Instructor updated successfully');
                } else {
                    const response = await api.createCourseInstructor(instructor);
                    instructors.value.push(response.data);
                    toast.success('Instructor created successfully');
                }
                showInstructorModal.value = false;
            } catch (error) {
                toast.error('Failed to save instructor');
            }
        };

        // Confirm delete instructor
        const confirmDeleteInstructor = (id) => {
            instructorToDelete.value = id;
            showConfirmDelete.value = true;
        };

        // Delete instructor
        const deleteInstructor = async () => {
            try {
                await api.deleteCourseInstructor(instructorToDelete.value);
                instructors.value = instructors.value.filter(instructor => instructor.id !== instructorToDelete.value);
                toast.success('Instructor deleted successfully');
            } catch (error) {
                toast.error('Failed to delete instructor');
            } finally {
                showConfirmDelete.value = false;
                instructorToDelete.value = null;
            }
        };

        // On mounted, load instructors from API
        onMounted(loadInstructors);

        return {
            showInstructorModal,
            isEditing,
            currentInstructor,
            instructors,
            searchQuery,
            filteredInstructors,
            paginatedInstructors,
            totalPages,
            currentPage,
            perPage,
            loading,
            showConfirmDelete,
            openCreateModal,
            editInstructor,
            saveInstructor,
            confirmDeleteInstructor,
            deleteInstructor
        };
    }
};
</script>
