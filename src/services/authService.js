import {authAxiosInstance} from './axiosInstance';
import { jwtDecode } from 'jwt-decode'; // Use named import

const API_URL = `${process.env.VUE_APP_AUTH_API_URL || 'https://localhost:5175/api'}/auth`;

// Login method
const login = async (loginData) => {
  const response = await authAxiosInstance.post(`${API_URL}/login`, loginData);
  if (response.data.isSuccess) {
    localStorage.setItem('token', response.data.result.token);
  }
  return response.data;
};

// Get Token from localStorage
const getToken = () => {
  const token = localStorage.getItem('token');
  return token;
};

// Get User Role from Token
const getUserRole = () => {
  const token = getToken();
  if (token) {
    try {
      const decodedToken = jwtDecode(token);

      // Try multiple possible role claim names (ASP.NET Core uses different formats)
      const role = decodedToken.role
        || decodedToken['http://schemas.microsoft.com/ws/2008/06/identity/claims/role']
        || decodedToken['Role']
        || decodedToken['roles'];

      // Handle case where role is an array (multiple roles)
      if (Array.isArray(role)) {
        return role[0]; // Return first role, or you could return all roles
      }

      return role;
    } catch (e) {
      console.error('Error decoding token for role:', e);
      return null;
    }
  }
  return null;
};

// Get User ID from Token
const getUserId = () => {
  const token = getToken();
  if (token) {
    try {
      const decodedToken = jwtDecode(token);
      // JWT can use different claims for user ID: sub, userId, nameid, etc.
      return decodedToken.sub || decodedToken.userId || decodedToken.nameid || decodedToken.id;
    } catch (e) {
      return null;
    }
  }
  return null;
};

// Get User Email from Token
const getUserEmail = () => {
  const token = getToken();
  if (token) {
    try {
      const decodedToken = jwtDecode(token);
      // Try multiple possible email claim names
      return decodedToken.email
        || decodedToken['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress']
        || decodedToken['Email']
        || null;
    } catch (e) {
      console.error('Error decoding token for email:', e);
      return null;
    }
  }
  return null;
};

// Register method
const register = async (registerData) => {
  const response = await authAxiosInstance.post(`${API_URL}/register`, registerData);
  return response.data;
};

// Check if User is Logged In
const isLoggedIn = () => {
    const token = getToken();
    if (token) {
      try {
        const decodedToken = jwtDecode(token);
        // Check if the token is still valid
        return !!decodedToken.exp && Date.now() / 1000 < decodedToken.exp;
      } catch (e) {
        // Token is invalid
        return false;
      }
    }
    return false;
  };
  
  const logout = () => {
    localStorage.removeItem('token'); // Remove token
  };
  

// Get all user roles from token (returns array)
const getUserRoles = () => {
  const token = getToken();
  console.log('🔑 getUserRoles: Token exists?', !!token);
  if (token) {
    try {
      const decodedToken = jwtDecode(token);
      console.log('🔓 getUserRoles: Full decoded token:', decodedToken);

      // Try multiple possible role claim names
      const roles = decodedToken.role
        || decodedToken['http://schemas.microsoft.com/ws/2008/06/identity/claims/role']
        || decodedToken['Role']
        || decodedToken['roles']
        || decodedToken['Roles'];

      console.log('🎭 getUserRoles: Found roles value:', roles);
      console.log('🎭 getUserRoles: All token keys:', Object.keys(decodedToken));

      // Always return an array
      if (Array.isArray(roles)) {
        console.log('✅ getUserRoles: Returning array of roles:', roles);
        return roles;
      } else if (roles) {
        console.log('✅ getUserRoles: Returning single role as array:', [roles]);
        return [roles];
      }
      console.log('⚠️ getUserRoles: No roles found, returning empty array');
      return [];
    } catch (e) {
      console.error('❌ getUserRoles: Error decoding token:', e);
      return [];
    }
  }
  console.log('⚠️ getUserRoles: No token found, returning empty array');
  return [];
};

// Check if user has a specific role
const hasRole = (roleName) => {
  const roles = getUserRoles();
  return roles.includes(roleName);
};

// Debug function to view decoded token (only for development)
const debugToken = () => {
  const token = getToken();
  if (token) {
    try {
      const decodedToken = jwtDecode(token);
      console.group('🔐 JWT Token Debug Info');
      console.log('Full Token:', decodedToken);
      console.log('User ID:', getUserId());
      console.log('User Role (single):', getUserRole());
      console.log('User Roles (all):', getUserRoles());
      console.log('Has Admins role?:', hasRole('Admins'));
      console.log('Token Expiry:', new Date(decodedToken.exp * 1000));
      console.log('Token Valid?:', isLoggedIn());
      console.groupEnd();
      return decodedToken;
    } catch (e) {
      console.error('Error decoding token:', e);
      return null;
    }
  } else {
    console.log('No token found');
    return null;
  }
};

export { login, register, getToken, getUserRole, getUserRoles, getUserId, getUserEmail, hasRole, isLoggedIn, logout, debugToken };
