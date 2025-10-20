<template>
    <div v-if="isLoggedIn">
      <button @click="handleLogout">Logout</button>
      <!-- User profile content -->
    </div>
    <div v-else>
      <h1>Please log in</h1>
      <!-- Login form or redirect to login page -->
    </div>
  </template>
  
  <script>
  import { isLoggedIn, logout } from '@/services/authService';
  import { useRouter } from 'vue-router';
  
  export default {
    setup() {
      const router = useRouter();
  
      const handleLogout = () => {
        logout(); // Clear authentication token
        router.push('/login'); // Redirect to login page or home page
      };
  
      return {
        isLoggedIn,
        handleLogout
      };
    }
  }
  </script>
  