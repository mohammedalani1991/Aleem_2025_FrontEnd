import { ref } from 'vue';

export function useConfirm() {
  const showConfirm = ref(false);
  const confirmOptions = ref({
    title: 'Confirm Action',
    message: 'Are you sure you want to proceed?',
    confirmText: 'Confirm',
    cancelText: 'Cancel'
  });

  let resolvePromise = null;

  const confirm = (options = {}) => {
    confirmOptions.value = {
      ...confirmOptions.value,
      ...options
    };
    showConfirm.value = true;

    return new Promise((resolve) => {
      resolvePromise = resolve;
    });
  };

  const handleConfirm = () => {
    if (resolvePromise) {
      resolvePromise(true);
    }
    showConfirm.value = false;
  };

  const handleCancel = () => {
    if (resolvePromise) {
      resolvePromise(false);
    }
    showConfirm.value = false;
  };

  return {
    showConfirm,
    confirmOptions,
    confirm,
    handleConfirm,
    handleCancel
  };
}
