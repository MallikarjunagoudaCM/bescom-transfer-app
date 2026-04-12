import axios from 'axios';

const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' }
});

// Attach token to every request
api.interceptors.request.use(config => {
  const token = localStorage.getItem('bescom_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Handle 401 globally
api.interceptors.response.use(
  res => res,
  err => {
    if (err.response?.status === 401) {
      localStorage.removeItem('bescom_token');
      localStorage.removeItem('bescom_user');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

// Auth
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login:    (data) => api.post('/auth/login', data),
  getMe:    ()     => api.get('/auth/me'),
  changePassword: (data) => api.put('/auth/change-password', data)
};

// Employee
export const employeeAPI = {
  getProfile:    ()     => api.get('/employee/profile'),
  updateProfile: (data) => api.put('/employee/profile', data),
  getList:       (params) => api.get('/employee/list', { params })
};

// Transfer
export const transferAPI = {
  apply:          (data) => api.post('/transfer/apply', data),
  getMyApplications: ()  => api.get('/transfer/my-applications'),
  getById:        (id)   => api.get(`/transfer/${id}`)
};

// Vacancy
export const vacancyAPI = {
  submit:   (data)   => api.post('/vacancy', data),
  getMy:    (params) => api.get('/vacancy/my', { params }),
  getAll:   (params) => api.get('/vacancy', { params }),
  update:   (id, data) => api.put(`/vacancy/${id}`, data)
};

// HR
export const hrAPI = {
  getDashboard:       ()           => api.get('/hr/dashboard'),
  getCycles:          ()           => api.get('/hr/cycles'),
  createCycle:        (data)       => api.post('/hr/cycles', data),
  updateCycleStatus:  (id, status) => api.put(`/hr/cycles/${id}/status`, { status }),
  generateMeritList:  (cycleId)    => api.post(`/hr/cycles/${cycleId}/generate-merit`),
  getMeritList:       (cycleId, params) => api.get(`/hr/merit-list/${cycleId}`, { params }),
  processApplication: (id, data)   => api.put(`/hr/applications/${id}/process`, data)
};

export const masterAPI = {
  getHierarchy: () => api.get('/admin/hierarchy')
};

export default api;

// Cycle APIs
export const cycleAPI = {
  getActive:    () => api.get('/transfer/active-cycle'),
  getOpenCycles:() => api.get('/transfer/open-cycles'),
  getAll:       () => api.get('/hr/cycles')
};
