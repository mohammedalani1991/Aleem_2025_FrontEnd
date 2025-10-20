<template>
  <div :class="containerClass">
    <div :class="spinnerClass" role="status">
      <svg class="animate-spin" :class="sizeClass" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg>
      <span v-if="text" class="ml-2">{{ text }}</span>
      <span class="sr-only">{{ text || 'Loading...' }}</span>
    </div>
  </div>
</template>

<script>
export default {
  name: 'LoadingSpinner',
  props: {
    size: {
      type: String,
      default: 'md',
      validator: (value) => ['xs', 'sm', 'md', 'lg', 'xl'].includes(value)
    },
    color: {
      type: String,
      default: 'primary',
      validator: (value) => ['primary', 'secondary', 'white', 'gray'].includes(value)
    },
    text: {
      type: String,
      default: ''
    },
    center: {
      type: Boolean,
      default: false
    },
    fullScreen: {
      type: Boolean,
      default: false
    }
  },
  computed: {
    containerClass() {
      if (this.fullScreen) {
        return 'fixed inset-0 flex items-center justify-center bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm z-50';
      }
      if (this.center) {
        return 'flex items-center justify-center py-12';
      }
      return 'inline-flex items-center';
    },
    spinnerClass() {
      const colors = {
        primary: 'text-blue-600',
        secondary: 'text-gray-600',
        white: 'text-white',
        gray: 'text-gray-400'
      };
      return `inline-flex items-center ${colors[this.color] || colors.primary}`;
    },
    sizeClass() {
      const sizes = {
        xs: 'w-4 h-4',
        sm: 'w-5 h-5',
        md: 'w-8 h-8',
        lg: 'w-12 h-12',
        xl: 'w-16 h-16'
      };
      return sizes[this.size] || sizes.md;
    }
  }
};
</script>
