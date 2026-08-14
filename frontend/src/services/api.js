import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://127.0.0.1:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Leads
export const getLeads = (params = {}) => api.get('/leads/', { params });
export const getLead = (id) => api.get(`/leads/${id}/`);
export const createLead = (data) => api.post('/leads/', data);
export const updateLead = (id, data) => api.put(`/leads/${id}/`, data);
export const deleteLead = (id) => api.delete(`/leads/${id}/`);

export default api;
