import axios from 'axios';

// API Configuration
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const isAdminEndpoint = typeof config.url === 'string' && config.url.startsWith('/admin');
    const isProductManagement = typeof config.url === 'string' && 
      (config.url.startsWith('/products') || config.url.startsWith('/categories')) && 
      (config.method === 'post' || config.method === 'put' || config.method === 'delete');
    
    const userToken = localStorage.getItem('token');
    const adminToken = localStorage.getItem('adminToken');

    if ((isAdminEndpoint || isProductManagement) && adminToken) {
      config.headers.Authorization = `Bearer ${adminToken}`;
    } else if (!isAdminEndpoint && !isProductManagement && userToken) {
      config.headers.Authorization = `Bearer ${userToken}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && localStorage.getItem('token')) {
      // Token expired or invalid
      localStorage.removeItem('token');
      window.location.href = '/signin';
    }
    return Promise.reject(error);
  }
);

// Authentication API
export const authAPI = {
  login: async (email, password) => {
    const response = await api.post('/auth/login', { email, password });
    return response.data;
  },

  register: async (userData) => {
    const response = await api.post('/auth/signup', userData);
    return response.data;
  },

  getProfile: async () => {
    const response = await api.get('/auth/profile');
    return response.data;
  },

  updateProfile: async (profileData) => {
    const response = await api.put('/auth/profile', profileData);
    return response.data;
  },

  changePassword: async (passwordData) => {
    const response = await api.post('/auth/change-password', passwordData);
    return response.data;
  },
};

// Products API
export const productsAPI = {
  getAll: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    const response = await api.get(`/products${queryString ? `?${queryString}` : ''}`);
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`/products/${id}`);
    return response.data;
  },

  getFeatured: async (limit = 8) => {
    const response = await api.get(`/products/featured/list?limit=${limit}`);
    return response.data;
  },

  getOnSale: async (limit = 8) => {
    const response = await api.get(`/products/sale/list?limit=${limit}`);
    return response.data;
  },

  search: async (query, filters = {}) => {
    const params = {
      search: query,
      ...filters
    };
    const queryString = new URLSearchParams(params).toString();
    const response = await api.get(`/products?${queryString}`);
    return response.data;
  },

  getSearchSuggestions: async (query) => {
    const response = await api.get(`/products/search/suggestions?q=${query}`);
    return response.data;
  },
};

// Categories API
export const categoriesAPI = {
  getAll: async (activeOnly = true) => {
    const response = await api.get(`/categories${activeOnly ? '?active=true' : ''}`);
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`/categories/${id}`);
    return response.data;
  },

  getProducts: async (slug, params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    const response = await api.get(`/categories/${slug}/products${queryString ? `?${queryString}` : ''}`);
    return response.data;
  },
};

// Admin API (for admin functionality)
export const adminAPI = {
  login: async (email, password) => {
    const response = await api.post('/admin/login', { email, password });
    return response.data;
  },

  getDashboard: async () => {
    const response = await api.get('/admin/dashboard');
    return response.data;
  },

  getUsers: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    const response = await api.get(`/admin/users${queryString ? `?${queryString}` : ''}`);
    return response.data;
  },

  getProducts: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    const response = await api.get(`/products${queryString ? `?${queryString}` : ''}`);
    return response.data;
  },

  // Categories management
  createCategory: async (formData) => {
    const response = await api.post('/categories', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  },

  updateCategory: async (id, formData) => {
    const response = await api.put(`/categories/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  },

  deleteCategory: async (id) => {
    const response = await api.delete(`/categories/${id}`);
    return response.data;
  },

  // Products management
  createProduct: async (formData) => {
    const response = await api.post('/products', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  },

  updateProduct: async (id, formData) => {
    const response = await api.put(`/products/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  },

  deleteProduct: async (id) => {
    const response = await api.delete(`/products/${id}`);
    return response.data;
  },
};

// Utility function to handle API errors
export const handleApiError = (error) => {
  if (error.response) {
    // Server responded with error status
    return error.response.data?.message || 'An error occurred';
  } else if (error.request) {
    // Request was made but no response received
    return 'Network error. Please check your connection.';
  } else {
    // Something else happened
    return error.message || 'An unexpected error occurred';
  }
};

export default api;
