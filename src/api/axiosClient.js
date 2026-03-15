import axios from 'axios';

// Base URLs - Update these based on your API Gateway configuration
const BASE_URL = 'http://localhost:8080/api/v1';

// Create axios instances
export const authClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true, // Important for cookies (refresh token)
});

export const productClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to attach JWT token
const attachTokenInterceptor = (config) => {
  const token = localStorage.getItem('accessToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
};

// Response interceptor to handle token refresh
const handleTokenRefresh = async (error) => {
  const originalRequest = error.config;

  // If error is 401 and we haven't retried yet
  if (error.response?.status === 401 && !originalRequest._retry) {
    originalRequest._retry = true;

    try {
      // Call refresh endpoint
      const response = await authClient.post('/auth/refresh');
      const { accessToken } = response.data;

      // Store new token
      localStorage.setItem('accessToken', accessToken);

      // Retry original request with new token
      originalRequest.headers.Authorization = `Bearer ${accessToken}`;
      return axios(originalRequest);
    } catch (refreshError) {
      // Refresh failed, clear auth and redirect to login
      localStorage.removeItem('accessToken');
      localStorage.removeItem('userRole');
      window.location.href = '/login';
      return Promise.reject(refreshError);
    }
  }

  return Promise.reject(error);
};

// Apply interceptors to both clients
[authClient, productClient].forEach((client) => {
  client.interceptors.request.use(attachTokenInterceptor, (error) =>
    Promise.reject(error)
  );

  client.interceptors.response.use(
    (response) => response,
    handleTokenRefresh
  );
});

export default { authClient, productClient };
