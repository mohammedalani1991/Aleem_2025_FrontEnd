import { createRouter, createWebHistory } from 'vue-router';
import { getToken, getUserRole, isLoggedIn, getUserId } from '@/services/authService';
import api from '@/services/api';
import { showToast } from '@/services/toastService';

// Public routes - eagerly loaded
import Home from '../views/MainHome.vue';
import Login from '../views/Login.vue';
import Register from '../views/Register.vue';

const routes = [
  // Public Routes
  {
    path: '/',
    name: 'Home',
    component: Home,
    meta: { requiresAuth: false }
  },
  {
    path: '/login',
    name: 'Login',
    component: Login,
    meta: { requiresAuth: false, hideForAuth: true }
  },
  {
    path: '/register',
    name: 'Register',
    component: Register,
    meta: { requiresAuth: false, hideForAuth: true }
  },
  {
    path: '/courses',
    name: 'CourseList',
    component: () => import('../views/CourseList.vue'),
    meta: { requiresAuth: false }
  },
  {
    path: '/categories/:id',
    name: 'CategoryView',
    component: () => import('../views/CategoryView.vue'),
    meta: { requiresAuth: false, title: 'Category - ARID E-Learning' }
  },
  {
    path: '/courses/:id',
    name: 'CourseDetails',
    component: () => import('../views/CourseDetails.vue'),
    meta: { requiresAuth: false }
  },
  {
    path: '/course/:id/learn',
    name: 'CourseLearn',
    component: () => import('../views/CourseLearn.vue'),
    meta: { requiresAuth: true, requiresRegistration: true }
  },
  {
    path: '/about',
    name: 'About',
    component: () => import('../views/AboutUs.vue'),
    meta: { requiresAuth: false, title: 'About Us - ARID E-Learning' }
  },
  {
    path: '/contact',
    name: 'Contact',
    component: () => import('../views/ContactUs.vue'),
    meta: { requiresAuth: false, title: 'Contact Us - ARID E-Learning' }
  },
  {
    path: '/privacy',
    name: 'Privacy',
    component: () => import('../views/Privacy.vue'),
    meta: { requiresAuth: false, title: 'Privacy Policy - ARID E-Learning' }
  },
  {
    path: '/team',
    name: 'Team',
    component: () => import('../views/TeamMembers.vue'),
    meta: { requiresAuth: false, title: 'Our Team - ARID E-Learning' }
  },

  // User Routes - Protected and Lazy Loaded
  {
    path: '/my-learning',
    name: 'MyLearning',
    component: () => import('../views/MyLearning.vue'),
    meta: { requiresAuth: true, title: 'My Learning - ARID E-Learning' }
  },
  {
    path: '/profile',
    name: 'Profile',
    component: () => import('../views/Profile.vue'),
    meta: { requiresAuth: true, title: 'Profile - ARID E-Learning' }
  },
  {
    path: '/settings',
    name: 'Settings',
    component: () => import('../views/Settings.vue'),
    meta: { requiresAuth: true, title: 'Settings - ARID E-Learning' }
  },

  // Admin Routes - Protected and Lazy Loaded with AdminLayout
  {
    path: '/admin',
    component: () => import('../layouts/AdminLayout.vue'),
    meta: { requiresAuth: true, requiresRole: 'Admins' },
    children: [
      {
        path: '',
        redirect: '/admin/dashboard'
      },
      {
        path: 'dashboard',
        name: 'AdminDashboard',
        component: () => import('../views/AdminDashboard.vue'),
        meta: { requiresAuth: true, requiresRole: 'Admins', title: 'Admin Dashboard - ARID E-Learning' }
      },
      {
        path: 'courses',
        name: 'AdminCourses',
        component: () => import('../views/AdminCourses.vue'),
        meta: { requiresAuth: true, requiresRole: 'Admins', title: 'Manage Courses - ARID E-Learning' }
      },
      {
        path: 'categories',
        name: 'AdminCategories',
        component: () => import('../views/AdminCategories.vue'),
        meta: { requiresAuth: true, requiresRole: 'Admins', title: 'Manage Categories - ARID E-Learning' }
      },
      {
        path: 'chapters',
        name: 'AdminChapters',
        component: () => import('../views/AdminChapters.vue'),
        meta: { requiresAuth: true, requiresRole: 'Admins', title: 'Manage Chapters - ARID E-Learning' }
      },
      {
        path: 'contents',
        name: 'AdminContents',
        component: () => import('../views/AdminContents.vue'),
        meta: { requiresAuth: true, requiresRole: 'Admins', title: 'Manage Contents - ARID E-Learning' }
      },
      {
        path: 'users',
        name: 'AdminUsers',
        component: () => import('../views/AdminUsers.vue'),
        meta: { requiresAuth: true, requiresRole: 'Admins', title: 'Manage Users - ARID E-Learning' }
      },
      {
        path: 'instructors',
        name: 'AdminInstructors',
        component: () => import('../views/AdminInstructors.vue'),
        meta: { requiresAuth: true, requiresRole: 'Admins', title: 'Manage Instructors - ARID E-Learning' }
      },
      {
        path: 'roles',
        name: 'AdminRoles',
        component: () => import('../views/AdminRoles.vue'),
        meta: { requiresAuth: true, requiresRole: 'Admins', title: 'Manage Roles - ARID E-Learning' }
      },
      {
        path: 'inquiries',
        name: 'AdminInquiries',
        component: () => import('../views/AdminInquiries.vue'),
        meta: { requiresAuth: true, requiresRole: 'Admins', title: 'Contact Inquiries - ARID E-Learning' }
      },
      {
        path: 'partners',
        name: 'AdminPartners',
        component: () => import('../views/AdminPartners.vue'),
        meta: { requiresAuth: true, requiresRole: 'Admins', title: 'Manage Partners - ARID E-Learning' }
      },
      {
        path: 'testimonials',
        name: 'AdminTestimonials',
        component: () => import('../views/AdminTestimonials.vue'),
        meta: { requiresAuth: true, requiresRole: 'Admins', title: 'Manage Testimonials - ARID E-Learning' }
      },
      {
        path: 'statistics',
        name: 'AdminPlatformStatistics',
        component: () => import('../views/AdminPlatformStatistics.vue'),
        meta: { requiresAuth: true, requiresRole: 'Admins', title: 'Manage Platform Statistics - ARID E-Learning' }
      },
      {
        path: 'website-settings',
        name: 'AdminWebsiteSettings',
        component: () => import('../views/AdminWebsiteSettings.vue'),
        meta: { requiresAuth: true, requiresRole: 'Admins', title: 'Website Settings - ARID E-Learning' }
      },
      {
        path: 'team-members',
        name: 'AdminTeamMembers',
        component: () => import('../views/AdminTeamMembers.vue'),
        meta: { requiresAuth: true, requiresRole: 'Admins', title: 'Manage Team Members - ARID E-Learning' }
      },
      {
        path: 'gallery',
        name: 'AdminGallery',
        component: () => import('../views/AdminGallery.vue'),
        meta: { requiresAuth: true, requiresRole: 'Admins', title: 'Media Gallery - ARID E-Learning' }
      }
    ]
  },

  // 404 Not Found
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('../views/NotFound.vue'),
    meta: { requiresAuth: false }
  }
];

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes,
});

// Navigation Guards
router.beforeEach(async (to, from, next) => {
  const token = getToken();
  const isAuthenticated = isLoggedIn();
  const requiresAuth = to.matched.some((record) => record.meta.requiresAuth);
  const hideForAuth = to.matched.some((record) => record.meta.hideForAuth);
  const requiresRole = to.meta.requiresRole;
  const requiresRegistration = to.meta.requiresRegistration;

  // Set page title
  document.title = to.meta.title || 'ARID E-Learning Platform';

  // Redirect authenticated users away from login page
  if (hideForAuth && isAuthenticated) {
    next('/');
    return;
  }

  // Check if route requires authentication
  if (requiresAuth) {
    if (!token || !isAuthenticated) {
      next({
        path: '/login',
        query: { redirect: to.fullPath } // Save intended destination
      });
      return;
    }

    // Check role-based access
    if (requiresRole) {
      const userRole = getUserRole();
      if (!userRole || userRole !== requiresRole) {
        // User doesn't have required role
        next({
          path: '/',
          query: { error: 'unauthorized' }
        });
        return;
      }
    }

    // Check if route requires course registration
    if (requiresRegistration) {
      const courseId = to.params.id;
      const userId = getUserId();

      if (!userId) {
        next('/login');
        return;
      }

      try {
        // Check if user is registered for the course
        await api.getUserCourseRegistration(userId, courseId);
        // User is registered, allow access
      } catch (err) {
        if (err.response?.status === 404) {
          // User is not registered - redirect to course details
          showToast.error('Please register for this course first');
          next(`/courses/${courseId}`);
          return;
        } else {
          // Other error - log and redirect to courses
          console.error('Error checking course registration:', err);
          showToast.error('Unable to verify course registration');
          next('/courses');
          return;
        }
      }
    }
  }

  next();
});

// Handle errors
router.onError((error) => {
  if (error.message.includes('Failed to fetch dynamically imported module')) {
    window.location.reload();
  }
});

export default router;
