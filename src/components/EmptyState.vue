<template>
  <div class="text-center py-12 px-4">
    <div class="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-800 mb-4">
      <!-- Custom Icon Slot -->
      <slot name="icon">
        <!-- Default Icon -->
        <svg class="w-8 h-8 text-gray-400 dark:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
        </svg>
      </slot>
    </div>

    <!-- Title -->
    <h3 class="text-lg font-medium text-gray-900 dark:text-white mb-2">
      {{ title }}
    </h3>

    <!-- Description -->
    <p class="text-sm text-gray-500 dark:text-gray-400 max-w-sm mx-auto mb-6">
      {{ description }}
    </p>

    <!-- Action Button Slot -->
    <slot name="action">
      <BaseButton
        v-if="actionText"
        variant="primary"
        @click="$emit('action')"
      >
        <template #icon>
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
          </svg>
        </template>
        {{ actionText }}
      </BaseButton>
    </slot>
  </div>
</template>

<script>
import BaseButton from './BaseButton.vue';

export default {
  name: 'EmptyState',
  components: {
    BaseButton
  },
  props: {
    title: {
      type: String,
      default: 'No items found'
    },
    description: {
      type: String,
      default: 'Get started by creating a new item.'
    },
    actionText: {
      type: String,
      default: ''
    }
  },
  emits: ['action']
};
</script>
