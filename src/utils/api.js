import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const apiCall = async (method, endpoint, data = null, config = {}) => {
  try {
    const response = await api.request({
      method,
      url: endpoint,
      data,
      ...config,
    });
    return {
      success: true,
      data: response.data,
    };
  } catch (error) {
    return {
      success: false,
      error: error.response?.data || { message: 'Network error' },
      status: error.response?.status || 500,
    };
  }
};

export const get = (endpoint, config) => apiCall('GET', endpoint, null, config);
export const post = (endpoint, data, config) => apiCall('POST', endpoint, data, config);
export const put = (endpoint, data, config) => apiCall('PUT', endpoint, data, config);
export const del = (endpoint, config) => apiCall('DELETE', endpoint, null, config);

export default api;

