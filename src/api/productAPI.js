import { productClient } from './axiosClient';

/**
 * Product API Service
 * Maps to ProductController endpoints
 */

export const productAPI = {
  /**
   * GET /api/v1/products/{id}
   * @param {number} id - Product ID
   * @returns {Promise<ProductDetailResponse>}
   */
  getProductById: async (id) => {
    const response = await productClient.get(`/products/${id}`);
    return response.data;
  },

  /**
   * GET /api/v1/products/search
   * @param {Object} params - Search parameters
   * @returns {Promise<PageProductSearchResponse>}
   */
  searchProducts: async (params = {}) => {
    const response = await productClient.get('/products/search', { params });
    return response.data;
  },

  /**
   * GET /api/v1/products/details
   * @param {Array<number>} inventoryIds - Array of inventory IDs
   * @returns {Promise<OrderProductsSnapshot>}
   */
  getOrderProducts: async (inventoryIds) => {
    const response = await productClient.get('/products/details', {
      params: { inventoryIds },
    });
    return response.data;
  },

  /**
   * POST /api/v1/products
   * Create a new product (requires seller role)
   * @param {FormData} formData - Product data with images
   * @returns {Promise<string>}
   */
  createProduct: async (formData) => {
    const response = await productClient.post('/products', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },
};

/**
 * Inventory API Service
 */
export const inventoryAPI = {
  /**
   * GET /api/v1/inventory/{id}
   * @param {number} id - Inventory ID
   * @returns {Promise<InventoryDetailDTO>}
   */
  getInventory: async (id) => {
    const response = await productClient.get(`/inventory/${id}`);
    return response.data;
  },

  /**
   * POST /api/v1/inventory/{id}/reserve
   * @param {number} id - Inventory ID
   * @param {Object} data - { orderId: UUID, quantity: number }
   * @returns {Promise<string>}
   */
  reserveStock: async (id, data) => {
    const response = await productClient.post(`/inventory/${id}/reserve`, data);
    return response.data;
  },

  /**
   * POST /api/v1/inventory/{id}/confirm
   * @param {number} id - Inventory ID
   * @param {Object} data - { orderId: UUID, quantity: number }
   * @returns {Promise<string>}
   */
  confirmReservation: async (id, data) => {
    const response = await productClient.post(`/inventory/${id}/confirm`, data);
    return response.data;
  },

  /**
   * POST /api/v1/inventory/{id}/release
   * @param {number} id - Inventory ID
   * @param {Object} data - { orderId: UUID, quantity: number }
   * @returns {Promise<string>}
   */
  releaseReservation: async (id, data) => {
    const response = await productClient.post(`/inventory/${id}/release`, data);
    return response.data;
  },

  /**
   * GET /api/v1/inventory/{orderId}/checkReservations
   * @param {string} orderId - Order UUID
   * @returns {Promise<Array<ReservationResponseDTO>>}
   */
  getReservationDetails: async (orderId) => {
    const response = await productClient.get(`/inventory/${orderId}/checkReservations`);
    return response.data;
  },

  /**
   * POST /api/v1/inventory/createInventory
   * @param {Object} data - CreateInventoryRequestDTO
   * @returns {Promise<string>}
   */
  createInventory: async (data) => {
    const response = await productClient.post('/inventory/createInventory', data);
    return response.data;
  },

  /**
   * POST /api/v1/inventory/{id}/addStock
   * @param {number} id - Inventory ID
   * @param {Object} data - { quantity: number, price: number }
   * @returns {Promise<string>}
   */
  addStock: async (id, data) => {
    const response = await productClient.post(`/inventory/${id}/addStock`, data);
    return response.data;
  },

  /**
   * POST /api/v1/inventory/{id}/adjustStock
   * @param {number} id - Inventory ID
   * @param {Object} data - { quantity: number }
   * @returns {Promise<string>}
   */
  adjustStock: async (id, data) => {
    const response = await productClient.post(`/inventory/${id}/adjustStock`, data);
    return response.data;
  },

  /**
   * POST /api/v1/inventory/{id}/priceUpdate
   * @param {number} id - Inventory ID
   * @param {Object} data - { price: number }
   * @returns {Promise<string>}
   */
  updatePrice: async (id, data) => {
    const response = await productClient.post(`/inventory/${id}/priceUpdate`, null, {
      params: { requestDTO: data },
    });
    return response.data;
  },
};
