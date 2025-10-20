<template>
  <div class="mb-4">
    <label class="block text-gray-700">{{ label }}</label>
    <div ref="editor" class="editor"></div>
    <p v-if="error" class="text-red-500 text-sm">{{ error }}</p>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue';
import Quill from 'quill';

export default {
  props: {
    modelValue: String,
    label: String,
    error: String,
  },
  emits: ['update:modelValue'],
  setup(props, { emit }) {
    const editor = ref(null);

    onMounted(() => {
      const quill = new Quill(editor.value, {
        theme: 'snow',
        modules: {
          toolbar: true,
        },
      });
      quill.root.innerHTML = props.modelValue || '';

      quill.on('text-change', () => {
        const htmlContent = quill.root.innerHTML.trim();
        emit('update:modelValue', htmlContent);
      });
    });

    return {
      editor,
    };
  },
};
</script>

<style scoped>
.editor {
  height: 100px;
}
</style>
