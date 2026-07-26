import api from './api';

export const leadService = {
  // Public lead submission
  createLead: async (leadData) => {
    const response = await api.post('/leads', leadData);
    return response.data;
  },

  // Admin lead retrieval with search, filter, and pagination
  getLeads: async ({ search = '', status = '', page = 0, size = 10, sortBy = 'createdAt', sortDir = 'desc' }) => {
    const params = new URLSearchParams();
    if (search) params.append('search', search);
    if (status && status !== 'ALL') params.append('status', status);
    params.append('page', page);
    params.append('size', size);
    params.append('sortBy', sortBy);
    params.append('sortDir', sortDir);

    const response = await api.get(`/leads?${params.toString()}`);
    return response.data;
  },

  // Get dashboard statistics
  getStats: async () => {
    const response = await api.get('/leads/stats');
    return response.data;
  },

  // Update status for a lead
  updateStatus: async (id, status) => {
    const response = await api.patch(`/leads/${id}/status`, { status });
    return response.data;
  },

  // Delete lead by ID
  deleteLead: async (id) => {
    const response = await api.delete(`/leads/${id}`);
    return response.data;
  },

  // Export leads to CSV file
  exportCsv: async (search = '', status = '') => {
    const params = new URLSearchParams();
    if (search) params.append('search', search);
    if (status && status !== 'ALL') params.append('status', status);

    const response = await api.get(`/leads/export?${params.toString()}`, {
      responseType: 'blob',
    });

    // Create a blob object and trigger download
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `leads_export_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    link.remove();
  },
};
