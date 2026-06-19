import axios from 'axios';

const API_URL =
  import.meta.env.VITE_API_URL ||
  'http://localhost:5000';

const api = axios.create({
  baseURL: API_URL,
  timeout: 60000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Handle auth errors safely
api.interceptors.response.use(
  (response) => response,

  (error) => {
    const status = error?.response?.status;
    const url = error?.config?.url || '';

    const authEndpoints = [
      '/signin',
      '/signup',
      '/me',
    ];

    const isAuthEndpoint =
      authEndpoints.some((route) =>
        url.includes(route)
      );

    if (status === 401 && !isAuthEndpoint) {
      localStorage.removeItem('token');

      if (
        window.location.pathname !== '/login'
      ) {
        window.location.href = '/login';
      }
    }

    return Promise.reject(error);
  }
);

export default api;