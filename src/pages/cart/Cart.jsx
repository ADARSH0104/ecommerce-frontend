import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import CartItem from '../../components/cart/CartItem';
import CartSummary from '../../components/cart/CartSummary';
import { productAPI } from '../../api/productAPI';

const Cart = () => {
  const navigate = useNavigate();
  const { cart, isLoading, error, fetchCart, increaseQuantity, decreaseQuantity, removeItem } =
    useCart();

  const [productDetails, setProductDetails] = useState({});
  const [loadingProducts, setLoadingProducts] = useState(false);

  // Fetch cart on mount
  useEffect(() => {
    fetchCart();
  }, []);

  // Fetch product details for all items in cart
  useEffect(() => {
    const fetchProductDetails = async () => {
      if (!cart || cart.isCartEmpty) return;

      setLoadingProducts(true);

      try {
        // Get all unique inventory IDs
        const inventoryIds = cart.itemDetails.map((item) => item.inventoryId);

        // Fetch product snapshots
        const response = await productAPI.getOrderProducts(inventoryIds);

        // Create a map of inventoryId -> product details
        const detailsMap = {};
        response.products.forEach((product) => {
          detailsMap[product.inventoryId] = product;
        });

        setProductDetails(detailsMap);
      } catch (err) {
        console.error('Error fetching product details:', err);
      } finally {
        setLoadingProducts(false);
      }
    };

    fetchProductDetails();
  }, [cart]);

  const handleCheckout = () => {
    // TODO: Navigate to checkout page
    navigate('/checkout');
  };

  // Loading state
  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex justify-center items-center min-h-[400px]">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
          <p className="text-red-800">{error}</p>
          <button
            onClick={fetchCart}
            className="mt-4 text-indigo-600 hover:text-indigo-800 font-medium"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // Empty cart
  if (!cart || cart.isCartEmpty) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center py-16">
          <svg
            className="mx-auto h-24 w-24 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
            />
          </svg>
          <h2 className="mt-6 text-2xl font-bold text-gray-900">Your cart is empty</h2>
          <p className="mt-2 text-gray-600">Add some products to get started!</p>
          <Link
            to="/products"
            className="mt-6 inline-block bg-indigo-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors"
          >
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Shopping Cart</h1>
        <p className="text-gray-600 mt-1">{cart.totalQuantity} items in your cart</p>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {cart.itemDetails.map((item) => (
            <CartItem
              key={item.itemId}
              item={item}
              onIncrease={increaseQuantity}
              onDecrease={decreaseQuantity}
              onRemove={removeItem}
              productDetails={productDetails[item.inventoryId]}
            />
          ))}

          {/* Continue Shopping Button (Mobile) */}
          <div className="lg:hidden">
            <Link
              to="/products"
              className="block text-center border border-gray-300 text-gray-700 py-3 px-6 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        </div>

        {/* Cart Summary */}
        <div className="lg:col-span-1">
          <CartSummary cart={cart} onCheckout={handleCheckout} />
        </div>
      </div>

      {/* Loading Overlay for Product Details */}
      {loadingProducts && (
        <div className="fixed inset-0 bg-black bg-opacity-20 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 shadow-xl">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading product details...</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
