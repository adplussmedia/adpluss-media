import axios from 'axios';

const rawApiUrl = (import.meta.env.VITE_API_URL || '').trim().replace(/\/+$/, '');
const baseURL = rawApiUrl
  ? rawApiUrl.endsWith('/api')
    ? rawApiUrl
    : `${rawApiUrl}/api`
  : import.meta.env.PROD
    ? 'https://adpluss-media-api.onrender.com/api'
    : '/api';

const api = axios.create({
  baseURL,
  withCredentials: true,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401 && window.location.pathname.startsWith('/admin') && window.location.pathname !== '/admin/login') {
      localStorage.removeItem('token');
      window.location.href = '/admin/login';
    }
    return Promise.reject(err);
  }
);

export default api;

// Public API calls
export const getServices = () => api.get('/services');
export const getServiceBySlug = (slug) => api.get(`/services/${slug}`);
export const getPackages = () => api.get('/packages');
export const getPortfolio = () => api.get('/portfolio');
export const getPortfolioBySlug = (slug) => api.get(`/portfolio/${slug}`);
export const getBlogs = () => api.get('/blogs');
export const getBlogBySlug = (slug) => api.get(`/blogs/${slug}`);
export const getTestimonials = () => api.get('/testimonials');
export const getSettings = () => api.get('/settings');
export const submitLead = (data) => api.post('/leads', data);

// Admin Auth & Users
export const adminLogin = (data) => api.post('/auth/login', data);
export const getMe = () => api.get('/auth/me');
export const adminLogout = () => api.post('/auth/logout');
export const getUsers = () => api.get('/auth/users');
export const createUser = (data) => api.post('/auth/users', data);
export const updateUser = (id, data) => api.put(`/auth/users/${id}`, data);
export const deleteUser = (id) => api.delete(`/auth/users/${id}`);

// Admin Leads
export const getLeads = (params) => api.get('/leads', { params });
export const getLeadById = (id) => api.get(`/leads/${id}`);
export const updateLead = (id, data) => api.put(`/leads/${id}`, data);
export const convertLeadToClient = (id, data) => api.post(`/leads/${id}/convert`, data);
export const deleteLead = (id) => api.delete(`/leads/${id}`);

// Admin Clients
export const getClients = () => api.get('/clients');
export const createClient = (data) => api.post('/clients', data);
export const updateClient = (id, data) => api.put(`/clients/${id}`, data);
export const deleteClient = (id) => api.delete(`/clients/${id}`);

// Admin Services
export const createService = (data) => api.post('/services', data);
export const updateService = (id, data) => api.put(`/services/${id}`, data);
export const deleteService = (id) => api.delete(`/services/${id}`);

// Admin Packages
export const createPackage = (data) => api.post('/packages', data);
export const updatePackage = (id, data) => api.put(`/packages/${id}`, data);
export const deletePackage = (id) => api.delete(`/packages/${id}`);

// Admin Portfolio
export const createPortfolio = (data) => api.post('/portfolio', data);
export const updatePortfolio = (id, data) => api.put(`/portfolio/${id}`, data);
export const deletePortfolio = (id) => api.delete(`/portfolio/${id}`);

// Admin Blog
export const createBlog = (data) => api.post('/blogs', data);
export const updateBlog = (id, data) => api.put(`/blogs/${id}`, data);
export const deleteBlog = (id) => api.delete(`/blogs/${id}`);

// Admin Testimonials
export const createTestimonial = (data) => api.post('/testimonials', data);
export const updateTestimonial = (id, data) => api.put(`/testimonials/${id}`, data);
export const deleteTestimonial = (id) => api.delete(`/testimonials/${id}`);

// Admin Settings & Upload & Dashboard
export const updateSettings = (data) => api.put('/settings', data);
export const uploadImage = (formData) => api.post('/upload', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
export const getDashboardStats = () => api.get('/dashboard/stats');
