import axios from 'axios';

// Create a completely fresh axios instance with explicit configuration
const apiClient = axios.create({
  baseURL: 'http://localhost:5000/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: false, // Set to false to avoid CORS issues
});

// Request interceptor for authentication
apiClient.interceptors.request.use(
  (config) => {
    // Only add admin token for admin endpoints
    if (config.url?.startsWith('/admin')) {
      const adminToken = localStorage.getItem('adminToken');
      if (adminToken) {
        config.headers.Authorization = `Bearer ${adminToken}`;
      }
    } else {
      // Add user token for non-admin endpoints
      const userToken = localStorage.getItem('token');
      if (userToken) {
        config.headers.Authorization = `Bearer ${userToken}`;
      }
    }
    
    console.log('API Request:', config.method?.toUpperCase(), config.baseURL + config.url);
    return config;
  },
  (error) => {
    console.error('Request interceptor error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => {
    console.log('API Response:', response.status, response.config.url);
    return response;
  },
  (error) => {
    console.error('API Error:', error.message);
    if (error.response) {
      console.error('Error details:', error.response.status, error.response.data);
    } else if (error.request) {
      console.error('Network error - no response received');
    }
    return Promise.reject(error);
  }
);

// Authentication API with explicit error handling
export const authAPI = {
  login: async (email, password) => {
    try {
      const response = await apiClient.post('/auth/login', { email, password });
      return response.data;
    } catch (error) {
      console.error('Login API error:', error);
      throw error;
    }
  },

  register: async (userData) => {
    try {
      console.log('Attempting registration with data:', userData);
      const response = await apiClient.post('/auth/signup', userData);
      console.log('Registration response:', response.data);
      return response.data;
    } catch (error) {
      console.error('Registration API error:', error);
      if (error.response) {
        console.error('Registration error details:', error.response.data);
      }
      throw error;
    }
  },

  getProfile: async () => {
    try {
      const response = await apiClient.get('/auth/profile');
      return response.data;
    } catch (error) {
      console.error('Profile API error:', error);
      throw error;
    }
  },

  updateProfile: async (profileData) => {
    try {
      const response = await apiClient.put('/auth/profile', profileData);
      return response.data;
    } catch (error) {
      console.error('Update profile API error:', error);
      throw error;
    }
  },

  changePassword: async (passwordData) => {
    try {
      const response = await apiClient.post('/auth/change-password', passwordData);
      return response.data;
    } catch (error) {
      console.error('Change password API error:', error);
      throw error;
    }
  }
};

// Admin API
export const adminAPI = {
  login: async (email, password) => {
    try {
      const response = await apiClient.post('/admin/login', { email, password });
      return response.data;
    } catch (error) {
      console.error('Admin login API error:', error);
      throw error;
    }
  },

  getDashboard: async () => {
    try {
      const response = await apiClient.get('/admin/dashboard');
      return response.data;
    } catch (error) {
      console.error('Admin dashboard API error:', error);
      throw error;
    }
  },

  getUsers: async (params = {}) => {
    try {
      const queryString = new URLSearchParams(params).toString();
      const response = await apiClient.get(`/admin/users${queryString ? `?${queryString}` : ''}`);
      return response.data;
    } catch (error) {
      console.error('Get users API error:', error);
      throw error;
    }
  },

  getProducts: async (params = {}) => {
    try {
      const queryString = new URLSearchParams(params).toString();
      const response = await apiClient.get(`/products${queryString ? `?${queryString}` : ''}`);
      return response.data;
    } catch (error) {
      console.error('Get products API error:', error);
      throw error;
    }
  },

  createProduct: async (formData) => {
    try {
      const response = await apiClient.post('/products', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      return response.data;
    } catch (error) {
      console.error('Create product API error:', error);
      throw error;
    }
  },

  updateProduct: async (id, formData) => {
    try {
      const response = await apiClient.put(`/products/${id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      return response.data;
    } catch (error) {
      console.error('Update product API error:', error);
      throw error;
    }
  },

  deleteProduct: async (id) => {
    try {
      const response = await apiClient.delete(`/products/${id}`);
      return response.data;
    } catch (error) {
      console.error('Delete product API error:', error);
      throw error;
    }
  }
};

// Products API
export const productsAPI = {
  getAll: async (params = {}) => {
    try {
      const queryString = new URLSearchParams(params).toString();
      const response = await apiClient.get(`/products${queryString ? `?${queryString}` : ''}`);
      return response.data;
    } catch (error) {
      console.error('Get all products API error:', error);
      throw error;
    }
  },

  getById: async (id) => {
    try {
      const response = await apiClient.get(`/products/${id}`);
      return response.data;
    } catch (error) {
      console.error('Get product by ID API error:', error);
      throw error;
    }
  }
};

// Categories API
export const categoriesAPI = {
  getAll: async (activeOnly = true) => {
    try {
      const response = await apiClient.get(`/categories${activeOnly ? '?active=true' : ''}`);
      return response.data;
    } catch (error) {
      console.error('Get categories API error:', error);
      throw error;
    }
  },

  getById: async (id) => {
    try {
      const response = await apiClient.get(`/categories/${id}`);
      return response.data;
    } catch (error) {
      console.error('Get category by ID API error:', error);
      throw error;
    }
  }
};

// Utility function to handle API errors
export const handleApiError = (error) => {
  console.error('API Error:', error);
  
  if (error.response) {
    // Server responded with error status
    const message = error.response.data?.message || 'An error occurred';
    console.error('Server error:', message);
    return message;
  } else if (error.request) {
    // Request was made but no response received
    console.error('Network error - no response received');
    return 'Network error. Please check your connection.';
  } else {
    // Something else happened
    console.error('Request setup error:', error.message);
    return error.message || 'An unexpected error occurred';
  }
};

export default apiClient;
