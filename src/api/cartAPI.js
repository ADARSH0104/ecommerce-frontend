import axios from 'axios';

// Cart service base URL
const BASE_URL = 'http://localhost:8080/api/v1';

// Create cart client
export const cartClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to attach JWT token
cartClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('accessToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for token refresh
cartClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        // Assuming you have an auth refresh endpoint
        const { authClient } = await import('./axiosClient');
        const response = await authClient.post('/auth/refresh');
        const { accessToken } = response.data;

        localStorage.setItem('accessToken', accessToken);

        originalRequest.headers.Authorization = `Bearer ${accessToken}`;
        return axios(originalRequest);
      } catch (refreshError) {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('userRole');
        window.location.href = '/login';
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

/**
 * Cart API Service
 */
export const cartAPI = {
  /**
   * GET /api/v1/cart/{userId}
   * Get user's cart
   * @param {number} userId - User ID
   * @returns {Promise<CartResponseDTO>}
   */
  getCart: async (userId) => {
    const response = await cartClient.get(`/cart/${userId}`);
    return response.data;
  },

  /**
   * GET /api/v1/cart/{userId}/{inventoryId}
   * Get specific item details in cart
   * @param {number} userId - User ID
   * @param {number} inventoryId - Inventory ID
   * @returns {Promise<ItemDetailDTO>}
   */
  getItemDetails: async (userId, inventoryId) => {
    const response = await cartClient.get(`/cart/${userId}/${inventoryId}`);
    return response.data;
  },

  /**
   * POST /api/v1/cart/addItem
   * Add item to cart
   * @param {Object} data - { inventoryId: number, userId: number, quantity: number }
   * @returns {Promise<string>}
   */
  addItem: async (data) => {
    const response = await cartClient.post('/cart/addItem', data);
    return response.data;
  },

  /**
   * PUT /api/v1/cart/manageCart/{itemId}/addQuantity
   * Increase item quantity
   * @param {number} itemId - Item ID
   * @returns {Promise<string>}
   */
  increaseQuantity: async (itemId) => {
    const response = await cartClient.put(`/cart/manageCart/${itemId}/addQuantity`);
    return response.data;
  },

  /**
   * PUT /api/v1/cart/manageCart/{itemId}/decreaseQuantity
   * Decrease item quantity
   * @param {number} itemId - Item ID
   * @returns {Promise<string>}
   */
  decreaseQuantity: async (itemId) => {
    const response = await cartClient.put(`/cart/manageCart/${itemId}/decreaseQuantity`);
    return response.data;
  },

  /**
   * DELETE /api/v1/cart/{itemId}/removeItem
   * Remove item from cart
   * @param {number} itemId - Item ID
   * @returns {Promise<string>}
   */
  removeItem: async (itemId) => {
    const response = await cartClient.delete(`/cart/${itemId}/removeItem`);
    return response.data;
  },
};
