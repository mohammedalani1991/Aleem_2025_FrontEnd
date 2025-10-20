// src/services/axiosInstance.js
import axios from 'axios';
import router from '@/router/index';
import logger from './logger';

// Create the first Axios instance for E-Learning API
const axiosInstance = axios.create({
  baseURL: process.env.VUE_APP_API_URL || 'http://localhost:5296/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

// Create the second Axios instance for Auth API
const authAxiosInstance = axios.create({
  baseURL: process.env.VUE_APP_AUTH_API_URL || 'http://localhost:5175/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add a request interceptor to the first instance
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for the first instance
axiosInstance.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response) {
      if (error.response.status === 401) {
        // Token expired or unauthorized, redirect to login
        localStorage.removeItem('token');
        router.push('/login');
      } else {
        // Handle other errors
        logger.error('API Error:', error.response.data);
      }
    }
    return Promise.reject(error);
  }
);

// Add a request interceptor to the second instance
authAxiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for the second instance
authAxiosInstance.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response) {
      if (error.response.status === 401) {
        // Check if this request should skip auto-redirect (for graceful degradation)
        if (!error.config.skipAuthRedirect) {
          // Token expired or unauthorized, redirect to login
          localStorage.removeItem('token');
          router.push('/login');
        }
      } else {
        // Handle other errors
        logger.error('API Error:', error.response.data);
      }
    }
    return Promise.reject(error);
  }
);

// Export both instances as named exports
export { axiosInstance, authAxiosInstance };
