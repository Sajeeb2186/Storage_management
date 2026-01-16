import axios from 'axios';

// Use environment variable or default to production API
const API_URL = process.env.REACT_APP_API_URL || 'https://storage-management-system-1rn99s3q3-sajeeb2186s-projects.vercel.app/api';

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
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

export default api;
