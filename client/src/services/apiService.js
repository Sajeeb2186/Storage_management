import api from './api';

// Auth Services
export const authService = {
  register: async (name, email, password) => {
    const response = await api.post('/auth/register', { name, email, password });
    return response.data;
  },

  verifyOTP: async (email, otp) => {
    const response = await api.post('/auth/verify-otp', { email, otp });
    return response.data;
  },

  resendOTP: async (email) => {
    const response = await api.post('/auth/resend-otp', { email });
    return response.data;
  },

  login: async (data) => {
    const response = await api.post('/auth/login', data);
    if (response.data.data.token) {
      localStorage.setItem('token', response.data.data.token);
    }
    return response.data;
  },

  logout: () => {
    localStorage.removeItem('token');
  },

  getCurrentUser: async () => {
    const response = await api.get('/auth/me');
    return response.data;
  },

  forgotPassword: async (email) => {
    const response = await api.post('/auth/forgot-password', { email });
    return response.data;
  },

  verifyCode: async (email, code) => {
    const response = await api.post('/auth/verify-code', { email, code });
    return response.data;
  },

  resetPassword: async (email, code, newPassword) => {
    const response = await api.post('/auth/reset-password', {
      email,
      code,
      newPassword,
    });
    return response.data;
  },

  updateProfile: async (formData) => {
    const response = await api.put('/auth/profile', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  },

  changePassword: async (data) => {
    const response = await api.put('/auth/change-password', data);
    return response.data;
  },
};

// Folder Services
export const folderService = {
  getFolders: async (params = {}) => {
    const response = await api.get('/folders', { params });
    return response.data;
  },

  getFolder: async (id) => {
    const response = await api.get(`/folders/${id}`);
    return response.data;
  },

  createFolder: async (data) => {
    const response = await api.post('/folders', data);
    return response.data;
  },

  updateFolder: async (id, data) => {
    const response = await api.put(`/folders/${id}`, data);
    return response.data;
  },

  deleteFolder: async (id) => {
    const response = await api.delete(`/folders/${id}`);
    return response.data;
  },

  getStarredFolders: async () => {
    const response = await api.get('/folders/starred');
    return response.data;
  },
};

// File Services
export const fileService = {
  uploadFile: async (formData) => {
    const response = await api.post('/files/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  },

  getFiles: async (params = {}) => {
    const response = await api.get('/files', { params });
    return response.data;
  },

  getFile: async (id) => {
    const response = await api.get(`/files/${id}`);
    return response.data;
  },

  updateFile: async (id, data) => {
    const response = await api.put(`/files/${id}`, data);
    return response.data;
  },

  deleteFile: async (id) => {
    const response = await api.delete(`/files/${id}`);
    return response.data;
  },

  downloadFile: async (id) => {
    const response = await api.get(`/files/${id}/download`, {
      responseType: 'blob',
    });
    return response;
  },

  getStarredFiles: async () => {
    const response = await api.get('/files/favorites');
    return response.data;
  },

  getFilesByDate: async (startDate, endDate) => {
    const response = await api.get('/files/calendar', {
      params: { startDate, endDate },
    });
    return response.data;
  },
};
