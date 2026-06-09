import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api', // Matches backend port
});

// Request interceptor to add JWT token
API.interceptors.request.use(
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
// Response interceptor to handle 401 Unauthorized errors (stale/expired tokens)
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      if (typeof window !== 'undefined') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);
export const authAPI = {
  login: (credentials) => API.post('/auth/login', credentials),
  register: (userData) => API.post('/auth/register', userData),
};

export const resumeAPI = {
  getAll: () => API.get('/resumes'),
  getById: (id) => API.get(`/resumes/${id}`),
  create: (data) => API.post('/resumes', data),
  update: (id, data) => API.put(`/resumes/${id}`, data),
  delete: (id) => API.delete(`/resumes/${id}`),
};

export const aiAPI = {
  generateSummary: (data) => API.post('/ai/generate-summary', data),
  suggestSkills: (data) => API.post('/ai/suggest-skills', data),
  analyzeATS: (data) => API.post('/ai/analyze-ats', data),
};

export default API;
