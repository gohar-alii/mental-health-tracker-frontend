import api from './api';
import { jwtDecode } from 'jwt-decode';

let authCheckPromise = null;

export const handleGoogleLogin = () => {
  window.location.href = `${process.env.REACT_APP_API_URL}/auth/google`;
};

export const handleGoogleCallback = async (token) => {
  if (token) {
    localStorage.setItem('token', token);
    return jwtDecode(token);
  }
  return null;
};

export const getCurrentUser = async () => {
  // Cache the promise to prevent multiple calls
  if (!authCheckPromise) {
    authCheckPromise = (async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) return null;
        
        const response = await api.get('/auth/me');
        return response.data;
      } catch (error) {
        logout();
        return null;
      } finally {
        authCheckPromise = null;
      }
    })();
  }
  
  return authCheckPromise;
};

export const logout = () => {
  localStorage.removeItem('token');
};