# Vue.js Component Library Guide

This document provides comprehensive usage examples for all reusable components in the project.

## Table of Contents
1. [BaseButton](#basebutton)
2. [BaseModal](#basemodal)
3. [ConfirmModal](#confirmmodal)
4. [BasePagination](#basepagination)
5. [EmptyState](#emptystate)
6. [LoadingSpinner](#loadingspinner)
7. [Composables](#composables)

---

## BaseButton

A versatile button component with multiple variants, sizes, and loading states.

### Props
- `variant`: `'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'outline' | 'ghost' | 'link'` (default: `'primary'`)
- `size`: `'xs' | 'sm' | 'md' | 'lg' | 'xl'` (default: `'md'`)
- `disabled`: `boolean` (default: `false`)
- `loading`: `boolean` (default: `false`)
- `block`: `boolean` (default: `false`) - Full width button
- `rounded`: `boolean` (default: `false`) - Fully rounded button
- `tag`: `string` (default: `'button'`) - HTML tag to render
- `nativeType`: `string` (default: `'button'`)

### Usage Examples

```vue
<template>
  <!-- Basic button -->
  <BaseButton @click="handleClick">
    Click me
  </BaseButton>

  <!-- Button variants -->
  <BaseButton variant="primary">Primary</BaseButton>
  <BaseButton variant="danger">Delete</BaseButton>
  <BaseButton variant="success">Save</BaseButton>
  <BaseButton variant="outline">Cancel</BaseButton>

  <!-- Button sizes -->
  <BaseButton size="sm">Small</BaseButton>
  <BaseButton size="md">Medium</BaseButton>
  <BaseButton size="lg">Large</BaseButton>

  <!-- Button with icon -->
  <BaseButton variant="primary">
    <template #icon>
      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
      </svg>
    </template>
    Add New
  </BaseButton>

  <!-- Loading button -->
  <BaseButton :loading="isLoading" @click="submitForm">
    Submit
  </BaseButton>

  <!-- Full width button -->
  <BaseButton block variant="primary">
    Full Width Button
  </BaseButton>

  <!-- Disabled button -->
  <BaseButton disabled>
    Disabled
  </BaseButton>
</template>

<script>
import BaseButton from '@/components/BaseButton.vue';

export default {
  components: { BaseButton },
  data() {
    return {
      isLoading: false
    };
  },
  methods: {
    async submitForm() {
      this.isLoading = true;
      // Your async operation
      await someApiCall();
      this.isLoading = false;
    }
  }
};
</script>
```

---

## BaseModal

A reusable modal component with accessibility features.

### Props
- `modelValue`: `boolean` (required) - v-model for show/hide
- `title`: `string` - Modal title
- `closeOnBackdrop`: `boolean` (default: `true`) - Close when clicking backdrop

### Slots
- `default` - Modal body content
- `icon` - Icon before title
- `footer` - Modal footer (buttons, etc.)

### Usage

```vue
<template>
  <div>
    <BaseButton @click="showModal = true">Open Modal</BaseButton>

    <BaseModal v-model="showModal" title="Modal Title">
      <p>Your modal content goes here...</p>

      <template #footer>
        <BaseButton variant="primary" @click="save">
          Save
        </BaseButton>
        <BaseButton variant="outline" @click="showModal = false">
          Cancel
        </BaseButton>
      </template>
    </BaseModal>
  </div>
</template>

<script>
import BaseModal from '@/components/BaseModal.vue';
import BaseButton from '@/components/BaseButton.vue';

export default {
  components: { BaseModal, BaseButton },
  data() {
    return {
      showModal: false
    };
  },
  methods: {
    save() {
      // Your save logic
      this.showModal = false;
    }
  }
};
</script>
```

---

## ConfirmModal

A confirmation dialog modal - perfect replacement for `alert()` and `confirm()`.

### Props
- `modelValue`: `boolean` (required)
- `title`: `string` (default: `'Confirm Action'`)
- `message`: `string` (default: `'Are you sure you want to proceed?'`)
- `confirmText`: `string` (default: `'Confirm'`)
- `cancelText`: `string` (default: `'Cancel'`)

### Events
- `confirm` - Emitted when user confirms
- `cancel` - Emitted when user cancels

### Usage

```vue
<template>
  <div>
    <BaseButton variant="danger" @click="showConfirm = true">
      Delete Item
    </BaseButton>

    <ConfirmModal
      v-model="showConfirm"
      title="Delete Item"
      message="Are you sure you want to delete this item? This action cannot be undone."
      confirm-text="Delete"
      cancel-text="Cancel"
      @confirm="deleteItem"
      @cancel="showConfirm = false"
    />
  </div>
</template>

<script>
import ConfirmModal from '@/components/ConfirmModal.vue';
import BaseButton from '@/components/BaseButton.vue';

export default {
  components: { ConfirmModal, BaseButton },
  data() {
    return {
      showConfirm: false
    };
  },
  methods: {
    async deleteItem() {
      // Your delete logic
      await api.deleteItem(this.itemId);
      this.showConfirm = false;
    }
  }
};
</script>
```

---

## BasePagination

A professional pagination component with desktop and mobile views.

### Props
- `currentPage`: `number` (required)
- `totalPages`: `number` (required)
- `total`: `number` (required) - Total number of items
- `perPage`: `number` (default: `10`)
- `maxVisiblePages`: `number` (default: `5`)

### Events
- `page-changed` - Emitted with new page number

### Usage

```vue
<template>
  <div>
    <!-- Your list/table here -->
    <div v-for="item in paginatedItems" :key="item.id">
      {{ item.name }}
    </div>

    <!-- Pagination -->
    <BasePagination
      :current-page="currentPage"
      :total-pages="totalPages"
      :total="items.length"
      :per-page="perPage"
      @page-changed="currentPage = $event"
    />
  </div>
</template>

<script>
import BasePagination from '@/components/BasePagination.vue';

export default {
  components: { BasePagination },
  data() {
    return {
      items: [],
      currentPage: 1,
      perPage: 10
    };
  },
  computed: {
    totalPages() {
      return Math.ceil(this.items.length / this.perPage);
    },
    paginatedItems() {
      const start = (this.currentPage - 1) * this.perPage;
      const end = start + this.perPage;
      return this.items.slice(start, end);
    }
  }
};
</script>
```

---

## EmptyState

A beautiful empty state component for when lists/tables have no data.

### Props
- `title`: `string` (default: `'No items found'`)
- `description`: `string` (default: `'Get started by creating a new item.'`)
- `actionText`: `string` - Text for action button (optional)

### Slots
- `icon` - Custom icon
- `action` - Custom action button

### Events
- `action` - Emitted when action button clicked

### Usage

```vue
<template>
  <div>
    <!-- Show empty state when no data -->
    <EmptyState
      v-if="courses.length === 0"
      title="No courses yet"
      description="Get started by creating your first course"
      action-text="Create Course"
      @action="showCreateModal = true"
    >
      <template #icon>
        <svg class="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      </template>
    </EmptyState>

    <!-- Show data when available -->
    <div v-else v-for="course in courses" :key="course.id">
      {{ course.name }}
    </div>
  </div>
</template>

<script>
import EmptyState from '@/components/EmptyState.vue';

export default {
  components: { EmptyState },
  data() {
    return {
      courses: [],
      showCreateModal: false
    };
  }
};
</script>
```

---

## LoadingSpinner

A customizable loading spinner component.

### Props
- `size`: `'xs' | 'sm' | 'md' | 'lg' | 'xl'` (default: `'md'`)
- `color`: `'primary' | 'secondary' | 'white' | 'gray'` (default: `'primary'`)
- `text`: `string` - Optional loading text
- `center`: `boolean` (default: `false`) - Center in container
- `fullScreen`: `boolean` (default: `false`) - Full screen overlay

### Usage

```vue
<template>
  <div>
    <!-- Inline spinner -->
    <LoadingSpinner v-if="loading" />

    <!-- Centered spinner with text -->
    <LoadingSpinner
      v-if="loading"
      center
      text="Loading courses..."
    />

    <!-- Full screen spinner -->
    <LoadingSpinner
      v-if="loading"
      fullScreen
      size="xl"
      text="Please wait..."
    />

    <!-- Different sizes and colors -->
    <LoadingSpinner size="sm" color="gray" />
    <LoadingSpinner size="lg" color="primary" text="Processing..." />
  </div>
</template>

<script>
import LoadingSpinner from '@/components/LoadingSpinner.vue';

export default {
  components: { LoadingSpinner },
  data() {
    return {
      loading: false
    };
  }
};
</script>
```

---

## Composables

### useDarkMode

Manage dark mode with localStorage persistence.

```vue
<script>
import { useDarkMode } from '@/composables/useDarkMode';

export default {
  setup() {
    const { isDark, toggleDarkMode } = useDarkMode();

    return {
      isDark,
      toggleDarkMode
    };
  }
};
</script>

<template>
  <button @click="toggleDarkMode">
    {{ isDark ? 'Light Mode' : 'Dark Mode' }}
  </button>
</template>
```

### useConfirm

Promise-based confirmation dialogs.

```vue
<script>
import { useConfirm } from '@/composables/useConfirm';

export default {
  setup() {
    const { showConfirm, confirmOptions, confirm, handleConfirm, handleCancel } = useConfirm();

    const deleteItem = async () => {
      const confirmed = await confirm({
        title: 'Delete Item',
        message: 'Are you sure?',
        confirmText: 'Delete',
        cancelText: 'Cancel'
      });

      if (confirmed) {
        // Delete logic here
      }
    };

    return {
      showConfirm,
      confirmOptions,
      handleConfirm,
      handleCancel,
      deleteItem
    };
  }
};
</script>
```

---

## Best Practices

1. **Always use BaseButton** instead of raw `<button>` elements
2. **Use ConfirmModal** instead of `alert()` or `confirm()`
3. **Show loading states** with LoadingSpinner during async operations
4. **Display empty states** when lists are empty for better UX
5. **Use BasePagination** for consistent pagination across the app
6. **Implement dark mode** support in all new components

---

## Component Status

| Component | Status | Tests | Docs |
|-----------|--------|-------|------|
| BaseButton | ✅ Ready | ⏳ Pending | ✅ Complete |
| BaseModal | ✅ Ready | ⏳ Pending | ✅ Complete |
| ConfirmModal | ✅ Ready | ⏳ Pending | ✅ Complete |
| BasePagination | ✅ Ready | ⏳ Pending | ✅ Complete |
| EmptyState | ✅ Ready | ⏳ Pending | ✅ Complete |
| LoadingSpinner | ✅ Ready | ⏳ Pending | ✅ Complete |

---

## Support

For questions or issues with these components, please refer to the [main documentation](README.md) or contact the development team.
