import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ? `${import.meta.env.VITE_API_URL}/api` : 'http://localhost:5000/api',
  withCredentials: true, // Crucial for automatically attaching HttpOnly JWT cookies
  headers: {
    'Content-Type': 'application/json',
  },
});

// Response interceptor to handle token expiration/401 errors globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // In a real app, you might attempt to call a /refresh endpoint here first
      // before fully logging them out.
      console.warn('Unauthorized access - token expired or missing');
    }
    return Promise.reject(error);
  }
);

export default api;
