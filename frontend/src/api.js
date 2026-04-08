import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

console.log('🔗 API Base URL:', API_BASE_URL);

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    console.log(`📤 ${config.method.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error('❌ Request error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    console.log(`📥 ${response.status} ${response.statusText}`);
    return response;
  },
  (error) => {
    console.error('❌ Response error:', error.response?.status, error.response?.data || error.message);
    return Promise.reject(error);
  }
);

// Driver API calls
export const driverAPI = {
  addDriver: (name, x, y) => api.post('/drivers/add', { name, x, y }),
  getAllDrivers: () => api.get('/drivers'),
  getAvailableDrivers: () => api.get('/drivers/available'),
  getDriverById: (id) => api.get(`/drivers/${id}`),
};

// Ride API calls
export const rideAPI = {
  requestRide: (user_x, user_y) => api.post('/rides/request', { user_x, user_y }),
  completeRide: (rideId) => api.post(`/rides/${rideId}/complete`),
  getAllRides: () => api.get('/rides'),
  getRideById: (id) => api.get(`/rides/${id}`),
};

export default api;
