import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { productAPI, inventoryAPI } from '../api/productAPI';

/**
 * Hook to search products
 */
export const useSearchProducts = (searchParams = {}, options = {}) => {
  return useQuery({
    queryKey: ['products', 'search', searchParams],
    queryFn: () => productAPI.searchProducts(searchParams),
    ...options,
  });
};

/**
 * Hook to get product by ID
 */
export const useProduct = (productId, options = {}) => {
  return useQuery({
    queryKey: ['products', productId],
    queryFn: () => productAPI.getProductById(productId),
    enabled: !!productId,
    ...options,
  });
};

/**
 * Hook to get inventory details
 */
export const useInventory = (inventoryId, options = {}) => {
  return useQuery({
    queryKey: ['inventory', inventoryId],
    queryFn: () => inventoryAPI.getInventory(inventoryId),
    enabled: !!inventoryId,
    ...options,
  });
};

/**
 * Hook to get order products snapshot
 */
export const useOrderProducts = (inventoryIds, options = {}) => {
  return useQuery({
    queryKey: ['products', 'order', inventoryIds],
    queryFn: () => productAPI.getOrderProducts(inventoryIds),
    enabled: !!inventoryIds && inventoryIds.length > 0,
    ...options,
  });
};

/**
 * Hook to reserve inventory
 */
export const useReserveInventory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ inventoryId, data }) => inventoryAPI.reserveStock(inventoryId, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries(['inventory', variables.inventoryId]);
    },
  });
};

/**
 * Hook to confirm reservation
 */
export const useConfirmReservation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ inventoryId, data }) => inventoryAPI.confirmReservation(inventoryId, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries(['inventory', variables.inventoryId]);
    },
  });
};

/**
 * Hook to release reservation
 */
export const useReleaseReservation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ inventoryId, data }) => inventoryAPI.releaseReservation(inventoryId, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries(['inventory', variables.inventoryId]);
    },
  });
};

/**
 * Hook to get reservation details for an order
 */
export const useReservationDetails = (orderId, options = {}) => {
  return useQuery({
    queryKey: ['reservations', orderId],
    queryFn: () => inventoryAPI.getReservationDetails(orderId),
    enabled: !!orderId,
    ...options,
  });
};

/**
 * Hook to create a product (seller only)
 */
export const useCreateProduct = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (formData) => productAPI.createProduct(formData),
    onSuccess: () => {
      queryClient.invalidateQueries(['products']);
    },
  });
};
