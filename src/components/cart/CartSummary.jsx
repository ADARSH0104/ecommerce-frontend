import { Link } from 'react-router-dom';

const CartSummary = ({ cart, onCheckout }) => {
  if (!cart || cart.isCartEmpty) {
    return null;
  }

  // Calculate totals
  const subtotal = cart.itemDetails.reduce((sum, item) => {
    return sum + item.quantity * item.unitPrice;
  }, 0);

  const shipping = subtotal > 500 ? 0 : 50; // Free shipping over ₹500
  const tax = subtotal * 0.18; // 18% GST
  const total = subtotal + shipping + tax;

  const hasOutOfStock = cart.itemDetails.some((item) => item.isOutOfStock);
  const hasPriceChanges = cart.itemDetails.some((item) => item.priceChanged);

  return (
    <div className="bg-white rounded-lg border p-6 sticky top-4">
      <h2 className="text-xl font-bold text-gray-900 mb-4">Order Summary</h2>

      {/* Items Count */}
      <div className="border-b pb-4 mb-4">
        <div className="flex justify-between text-gray-600">
          <span>Items ({cart.totalQuantity})</span>
          <span>₹{subtotal.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</span>
        </div>
      </div>

      {/* Price Breakdown */}
      <div className="space-y-3 mb-4">
        <div className="flex justify-between text-gray-600">
          <span>Subtotal</span>
          <span>₹{subtotal.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</span>
        </div>

        <div className="flex justify-between text-gray-600">
          <span>Shipping</span>
          {shipping === 0 ? (
            <span className="text-green-600 font-medium">FREE</span>
          ) : (
            <span>₹{shipping.toLocaleString('en-IN')}</span>
          )}
        </div>

        <div className="flex justify-between text-gray-600">
          <span>Tax (GST 18%)</span>
          <span>₹{tax.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</span>
        </div>
      </div>

      {/* Total */}
      <div className="border-t pt-4 mb-6">
        <div className="flex justify-between items-center">
          <span className="text-lg font-semibold text-gray-900">Total</span>
          <span className="text-2xl font-bold text-gray-900">
            ₹{total.toLocaleString('en-IN', { maximumFractionDigits: 2 })}
          </span>
        </div>
      </div>

      {/* Warnings */}
      {hasOutOfStock && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-sm text-red-800">
            Some items are out of stock. Please remove them to proceed.
          </p>
        </div>
      )}

      {hasPriceChanges && (
        <div className="mb-4 p-3 bg-orange-50 border border-orange-200 rounded-lg">
          <p className="text-sm text-orange-800">Some item prices have changed.</p>
        </div>
      )}

      {/* Free Shipping Progress */}
      {shipping > 0 && subtotal < 500 && (
        <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-blue-800">
            Add ₹{(500 - subtotal).toLocaleString('en-IN')} more for free shipping!
          </p>
          <div className="mt-2 w-full bg-blue-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all"
              style={{ width: `${(subtotal / 500) * 100}%` }}
            />
          </div>
        </div>
      )}

      {/* Checkout Button */}
      <button
        onClick={onCheckout}
        disabled={hasOutOfStock}
        className="w-full bg-indigo-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed mb-3"
      >
        Proceed to Checkout
      </button>

      {/* Continue Shopping */}
      <Link
        to="/products"
        className="block text-center text-indigo-600 hover:text-indigo-800 font-medium"
      >
        Continue Shopping
      </Link>

      {/* Additional Info */}
      <div className="mt-6 pt-6 border-t">
        <div className="flex items-start gap-2 text-sm text-gray-600">
          <svg
            className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
            />
          </svg>
          <span>Secure checkout with encrypted payment</span>
        </div>
      </div>
    </div>
  );
};

export default CartSummary;
