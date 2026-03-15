import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { cartAPI } from '../api/cartAPI';

/**
 * Hook to get user's cart
 */
export const useGetCart = (userId, options = {}) => {
  return useQuery({
    queryKey: ['cart', userId],
    queryFn: () => cartAPI.getCart(userId),
    enabled: !!userId,
    ...options,
  });
};

/**
 * Hook to get specific item details
 */
export const useGetItemDetails = (userId, inventoryId, options = {}) => {
  return useQuery({
    queryKey: ['cart', 'item', userId, inventoryId],
    queryFn: () => cartAPI.getItemDetails(userId, inventoryId),
    enabled: !!userId && !!inventoryId,
    ...options,
  });
};

/**
 * Hook to add item to cart
 */
export const useAddToCart = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data) => cartAPI.addItem(data),
    onSuccess: (_, variables) => {
      // Invalidate cart query to refetch
      queryClient.invalidateQueries(['cart', variables.userId]);
    },
  });
};

/**
 * Hook to increase item quantity
 */
export const useIncreaseQuantity = (userId) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (itemId) => cartAPI.increaseQuantity(itemId),
    onSuccess: () => {
      queryClient.invalidateQueries(['cart', userId]);
    },
  });
};

/**
 * Hook to decrease item quantity
 */
export const useDecreaseQuantity = (userId) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (itemId) => cartAPI.decreaseQuantity(itemId),
    onSuccess: () => {
      queryClient.invalidateQueries(['cart', userId]);
    },
  });
};

/**
 * Hook to remove item from cart
 */
export const useRemoveItem = (userId) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (itemId) => cartAPI.removeItem(itemId),
    onSuccess: () => {
      queryClient.invalidateQueries(['cart', userId]);
    },
  });
};
