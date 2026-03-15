import { authClient } from './axiosClient';

/**
 * Auth API Service
 * Maps to AuthController endpoints
 */

export const authAPI = {
  /**
   * POST /api/v1/auth/signin
   * @param {Object} credentials - { email: string, password: string }
   * @returns {Promise<AuthResponse>} - { accessToken: string, role: string }
   */
  signin: async (credentials) => {
    const response = await authClient.post('/auth/signin', credentials);
    return response.data;
  },

  /**
   * POST /api/v1/auth/register
   * @param {Object} userData - SignUpRequest object
   * @returns {Promise<SignupResponse>} - { msg: string }
   */
  register: async (userData) => {
    const response = await authClient.post('/auth/register', userData);
    return response.data;
  },

  /**
   * POST /api/v1/auth/refresh
   * Refresh token is sent via cookie automatically
   * @returns {Promise<AuthResponse>} - { accessToken: string, role: string }
   */
  refresh: async () => {
    const response = await authClient.post('/auth/refresh');
    return response.data;
  },

  /**
   * POST /api/v1/auth/logout
   * @returns {Promise<Object>}
   */
  logout: async () => {
    const response = await authClient.post('/auth/logout');
    return response.data;
  },
};
