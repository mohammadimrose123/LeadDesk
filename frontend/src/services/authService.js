import api from './api';

export const authService = {
  login: async (email, password) => {
    const response = await api.post('/auth/login', { email, password });
    if (response.data.success && response.data.data.token) {
      localStorage.setItem('leaddesk_token', response.data.data.token);
      localStorage.setItem('leaddesk_user', JSON.stringify({
        email: response.data.data.email,
        role: response.data.data.role,
      }));
    }
    return response.data;
  },

  logout: () => {
    localStorage.removeItem('leaddesk_token');
    localStorage.removeItem('leaddesk_user');
  },

  getCurrentUser: () => {
    const userStr = localStorage.getItem('leaddesk_user');
    return userStr ? JSON.parse(userStr) : null;
  },

  getToken: () => {
    return localStorage.getItem('leaddesk_token');
  },

  isAuthenticated: () => {
    return !!localStorage.getItem('leaddesk_token');
  },
};
