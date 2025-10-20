import { ref, onMounted, watch } from 'vue';

export function useDarkMode() {
  const isDark = ref(false);

  // Initialize dark mode from localStorage or system preference
  const initDarkMode = () => {
    const stored = localStorage.getItem('color-theme');
    if (stored) {
      isDark.value = stored === 'dark';
    } else {
      // Check system preference
      isDark.value = window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    applyDarkMode();
  };

  // Apply dark mode to document
  const applyDarkMode = () => {
    if (isDark.value) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('color-theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('color-theme', 'light');
    }
  };

  // Toggle dark mode
  const toggleDarkMode = () => {
    isDark.value = !isDark.value;
    applyDarkMode();
  };

  // Watch for changes
  watch(isDark, () => {
    applyDarkMode();
  });

  // Initialize on mount
  onMounted(() => {
    initDarkMode();

    // Listen for system theme changes
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e) => {
      if (!localStorage.getItem('color-theme')) {
        isDark.value = e.matches;
      }
    };

    mediaQuery.addEventListener('change', handleChange);

    // Cleanup
    return () => {
      mediaQuery.removeEventListener('change', handleChange);
    };
  });

  return {
    isDark,
    toggleDarkMode
  };
}
