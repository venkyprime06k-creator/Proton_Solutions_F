import { create } from 'zustand';
import api from '../lib/api';

export const useAuthStore = create((set, get) => ({
  user: null,
  token: localStorage.getItem('token') || null,
  isLoading: false,
  isInitialized: false,

  login: async (email, password) => {
    set({ isLoading: true });
    try {
      const response = await api.post('/auth/signin', { email, password });
      const { user, token } = response.data;
      
      if (token) {
        localStorage.setItem('token', token);
      }
      
      set({ user, token, isLoading: false, isInitialized: true });
      return { user, token };
    } catch (error) {
      set({ isLoading: false, isInitialized: true });
      throw error;
    }
  },

  signup: async (email, password, name) => {
    set({ isLoading: true });
    try {
      const response = await api.post('/auth/signup', { email, password, name });
      const { user, token } = response.data;
      
      if (token) {
        localStorage.setItem('token', token);
      }
      
      set({ user, token, isLoading: false, isInitialized: true });
      return { user, token };
    } catch (error) {
      set({ isLoading: false, isInitialized: true });
      throw error;
    }
  },

  logout: async () => {
    try {
      await api.post('/auth/signout');
    } catch (error) {
      console.error('Logout error', error);
    } finally {
      localStorage.removeItem('token');
      set({ user: null, token: null, isInitialized: true });
    }
  },

  checkAuth: async () => {
    const token = localStorage.getItem('token');
    
    if (!token) {
      set({ user: null, token: null, isLoading: false, isInitialized: true });
      return;
    }
    
    set({ isLoading: true });
    try {
      const response = await api.get('/auth/me');
      set({ user: response.data, token, isLoading: false, isInitialized: true });
    } catch (error) {
      console.error('Auth check failed:', error);
      localStorage.removeItem('token');
      set({ user: null, token: null, isLoading: false, isInitialized: true });
    }
  },

  clearAuth: () => {
    localStorage.removeItem('token');
    set({ user: null, token: null, isLoading: false, isInitialized: true });
  },
}));
