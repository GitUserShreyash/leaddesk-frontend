import axios from 'axios';

const API_BASE_URL = "https://leaddesk-api-3apm.onrender.com";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  }
});

// Automatically inject JWT token into requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('admin_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

// Lead Services
export const submitLead = async (leadData) => {
  const response = await api.post('/api/leads', leadData);
  return response.data;
};

// Auth Services
export const loginAdmin = async (credentials) => {
  const response = await api.post('/api/auth/login', credentials);
  return response.data; // Expected { token: "..." }
};

// Admin Services
export const getLeads = async () => {
  const response = await api.get('/api/admin/leads');
  return response.data;
};

export const searchLeads = async (keyword) => {
  const response = await api.get('/api/admin/leads/search', {
    params: { keyword }
  });
  return response.data;
};

export const updateLeadStatus = async (id, status) => {
  const response = await api.put(`/api/admin/leads/${id}/status`, null, {
    params: { status }
  });
  return response.data;
};

export default api;
