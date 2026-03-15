import { createContext, useContext, useState, useEffect } from 'react';
import { cartAPI } from '../api/cartAPI';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(null);
  const [cartCount, setCartCount] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Get user ID from localStorage (you might have this elsewhere)
  const getUserId = () => {
    const userId = localStorage.getItem('userId');
    return userId ? parseInt(userId) : null;
  };

  // Fetch cart
  const fetchCart = async () => {
    // const userId = getUserId();
    const userId = 7;

    if (!userId) return;

    setIsLoading(true);
    setError(null);

    try {
      const cartData = await cartAPI.getCart(userId);
      setCart(cartData);
      setCartCount(cartData.totalQuantity || 0);
    } catch (err) {
      console.error('Error fetching cart:', err);
      setError(err.response?.data?.message || 'Failed to fetch cart');
    } finally {
      setIsLoading(false);
    }
  };

  // Add item to cart
  const addToCart = async (inventoryId, quantity = 1) => {
    // const userId = getUserId();
    // const userId = 7;
    // if (!userId) {
    // console.log("called error");
    //   setError('Please login to add items to cart');
    //   return { success: false, error: 'Not logged in' };
    // }

    try {
      await cartAPI.addItem({
        inventoryId,
        quantity,
      });

      // Refresh cart
      await fetchCart();

      return { success: true };
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Failed to add item to cart';
      setError(errorMsg);
      return { success: false, error: errorMsg };
    }
  };

  // Increase quantity
  const increaseQuantity = async (itemId) => {
    try {
      await cartAPI.increaseQuantity(itemId);
      await fetchCart();
      return { success: true };
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Failed to increase quantity';
      setError(errorMsg);
      return { success: false, error: errorMsg };
    }
  };

  // Decrease quantity
  const decreaseQuantity = async (itemId) => {
    try {
      await cartAPI.decreaseQuantity(itemId);
      await fetchCart();
      return { success: true };
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Failed to decrease quantity';
      setError(errorMsg);
      return { success: false, error: errorMsg };
    }
  };

  // Remove item
  const removeItem = async (itemId) => {
    try {
      await cartAPI.removeItem(itemId);
      await fetchCart();
      return { success: true };
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Failed to remove item';
      setError(errorMsg);
      return { success: false, error: errorMsg };
    }
  };

  // Clear error
  const clearError = () => setError(null);

  const value = {
    cart,
    cartCount,
    isLoading,
    error,
    fetchCart,
    addToCart,
    increaseQuantity,
    decreaseQuantity,
    removeItem,
    clearError,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
};
