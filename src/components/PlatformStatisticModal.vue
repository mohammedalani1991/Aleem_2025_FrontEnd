<template>
  <div class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
    <div class="bg-white dark:bg-gray-800 p-6 rounded shadow-lg w-3/4 md:w-1/2 max-h-[90vh] overflow-y-auto">
      <h2 class="text-xl font-bold mb-4 text-gray-900 dark:text-white">
        {{ isEditMode ? $t('Edit Platform Statistic') : $t('Create New Platform Statistic') }}
      </h2>
      <form @submit.prevent="onSubmit">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">

          <!-- Arabic Statistic Key -->
          <div class="mb-4">
            <label class="block text-gray-700 dark:text-gray-300 mb-2">{{ $t('Statistic Key (Arabic)') }}</label>
            <input
              v-model="formData.statisticKey"
              type="text"
              class="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              :placeholder="$t('e.g., TotalStudents')"
            />
            <span v-if="errors.statisticKey" class="text-red-500 text-sm">{{ errors.statisticKey }}</span>
          </div>

          <!-- English Statistic Key -->
          <div class="mb-4">
            <label class="block text-gray-700 dark:text-gray-300 mb-2">{{ $t('Statistic Key (English)') }}</label>
            <input
              v-model="formData.enStatisticKey"
              type="text"
              class="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              :placeholder="$t('e.g., TotalStudents')"
            />
            <span v-if="errors.enStatisticKey" class="text-red-500 text-sm">{{ errors.enStatisticKey }}</span>
          </div>

          <!-- Arabic Label -->
          <div class="mb-4">
            <label class="block text-gray-700 dark:text-gray-300 mb-2">{{ $t('Arabic Label') }}</label>
            <input
              v-model="formData.arLabel"
              type="text"
              class="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              :placeholder="$t('e.g., الطلاب النشطون')"
            />
            <span v-if="errors.arLabel" class="text-red-500 text-sm">{{ errors.arLabel }}</span>
          </div>

          <!-- English Label -->
          <div class="mb-4">
            <label class="block text-gray-700 dark:text-gray-300 mb-2">{{ $t('English Label') }}</label>
            <input
              v-model="formData.enLabel"
              type="text"
              class="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              :placeholder="$t('e.g., Active Students')"
            />
            <span v-if="errors.enLabel" class="text-red-500 text-sm">{{ errors.enLabel }}</span>
          </div>

          <!-- Value -->
          <div class="mb-4">
            <label class="block text-gray-700 dark:text-gray-300 mb-2">{{ $t('Value') }}</label>
            <input
              v-model.number="formData.value"
              type="number"
              class="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              :placeholder="$t('e.g., 15000')"
              min="0"
            />
            <span v-if="errors.value" class="text-red-500 text-sm">{{ errors.value }}</span>
          </div>

          <!-- Display Order -->
          <div class="mb-4">
            <label class="block text-gray-700 dark:text-gray-300 mb-2">{{ $t('Display Order') }}</label>
            <input
              v-model.number="formData.displayOrder"
              type="number"
              class="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              min="0"
            />
            <span v-if="errors.displayOrder" class="text-red-500 text-sm">{{ errors.displayOrder }}</span>
          </div>

          <!-- Icon (Tailwind CSS Class) -->
          <div class="mb-4 col-span-2">
            <label class="block text-gray-700 dark:text-gray-300 mb-2">
              {{ $t('Icon (Tailwind CSS Icon Name)') }}
              <span class="text-xs text-gray-500 dark:text-gray-400">({{ $t('Optional') }})</span>
            </label>
            <input
              v-model="formData.icon"
              type="text"
              class="w-full p-2 border rounded dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              :placeholder="$t('e.g., users, chart-bar, academic-cap')"
            />
            <p class="text-xs text-gray-500 dark:text-gray-400 mt-1">
              {{ $t('Enter Heroicons icon name for display') }}
            </p>
            <span v-if="errors.icon" class="text-red-500 text-sm">{{ errors.icon }}</span>
          </div>

          <!-- Is Active -->
          <div class="mb-4 flex items-center col-span-2">
            <input
              v-model="formData.isActive"
              type="checkbox"
              id="isActive"
              class="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 dark:focus:ring-blue-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
            />
            <label for="isActive" class="ml-2 text-sm font-medium text-gray-700 dark:text-gray-300">
              {{ $t('Active') }}
            </label>
          </div>

        </div>

        <!-- Buttons -->
        <div class="flex justify-end mt-6 gap-2">
          <button
            type="button"
            @click="$emit('close')"
            class="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 transition-colors"
          >
            {{ $t('Cancel') }}
          </button>
          <button
            type="submit"
            class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
          >
            {{ $t('Save') }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
import { defineComponent, reactive, watch } from 'vue';

export default defineComponent({
  name: 'PlatformStatisticModal',
  props: {
    statistic: {
      type: Object,
      default: () => ({
        id: 0,
        statisticKey: '',
        enStatisticKey: '',
        value: 0,
        icon: '',
        enLabel: '',
        arLabel: '',
        isActive: true,
        displayOrder: 0
      }),
    },
    isEditMode: {
      type: Boolean,
      default: false,
    },
  },
  emits: ['save', 'close'],
  setup(props, { emit }) {
    const formData = reactive({ ...props.statistic });
    const errors = reactive({});

    // Watch for changes in statistic prop
    watch(
      () => props.statistic,
      (newStatistic) => {
        Object.assign(formData, newStatistic);
      },
      { immediate: true }
    );

    const validateForm = () => {
      const newErrors = {};

      if (!formData.statisticKey || formData.statisticKey.trim() === '') {
        newErrors.statisticKey = 'Arabic statistic key is required';
      }

      if (!formData.enStatisticKey || formData.enStatisticKey.trim() === '') {
        newErrors.enStatisticKey = 'English statistic key is required';
      }

      if (!formData.arLabel || formData.arLabel.trim() === '') {
        newErrors.arLabel = 'Arabic label is required';
      }

      if (!formData.enLabel || formData.enLabel.trim() === '') {
        newErrors.enLabel = 'English label is required';
      }

      if (formData.value === null || formData.value === undefined || formData.value < 0) {
        newErrors.value = 'Value must be a positive number';
      }

      Object.assign(errors, newErrors);
      return Object.keys(newErrors).length === 0;
    };

    const onSubmit = () => {
      // Clear previous errors
      Object.keys(errors).forEach(key => delete errors[key]);

      if (validateForm()) {
        emit('save', { ...formData });
      }
    };

    return {
      formData,
      errors,
      onSubmit
    };
  },
});
</script>
