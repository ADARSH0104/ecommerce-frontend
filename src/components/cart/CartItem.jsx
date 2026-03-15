import { useState } from 'react';

const CartItem = ({ item, onIncrease, onDecrease, onRemove, productDetails }) => {
  const [isRemoving, setIsRemoving] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

  const handleIncrease = async () => {
    setIsUpdating(true);
    await onIncrease(item.itemId);
    setIsUpdating(false);
  };

  const handleDecrease = async () => {
    setIsUpdating(true);
    await onDecrease(item.itemId);
    setIsUpdating(false);
  };

  const handleRemove = async () => {
    if (window.confirm('Are you sure you want to remove this item?')) {
      setIsRemoving(true);
      await onRemove(item.itemId);
      setIsRemoving(false);
    }
  };

  const subtotal = item.quantity * item.unitPrice;

  return (
    <div className={`bg-white rounded-lg border p-4 ${isRemoving ? 'opacity-50' : ''}`}>
      <div className="flex gap-4">
        {/* Product Image */}
        <div className="w-24 h-24 bg-gray-200 rounded-lg flex-shrink-0 overflow-hidden">
          {productDetails?.thumbnailUrl ? (
            <img
              src={productDetails.thumbnailUrl}
              alt={productDetails.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400">
              <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </div>
          )}
        </div>

        {/* Product Details */}
        <div className="flex-1">
          <div className="flex justify-between">
            <div>
              <h3 className="font-semibold text-gray-900">
                {productDetails?.name || `Product #${item.inventoryId}`}
              </h3>
              {productDetails?.brand && (
                <p className="text-sm text-gray-500">{productDetails.brand}</p>
              )}
            </div>
            <button
              onClick={handleRemove}
              disabled={isRemoving}
              className="text-red-500 hover:text-red-700 p-2"
              aria-label="Remove item"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                />
              </svg>
            </button>
          </div>

          {/* Warnings */}
          <div className="mt-2 space-y-1">
            {item.isOutOfStock && (
              <div className="text-sm text-red-600 font-medium">Out of Stock</div>
            )}
            {item.priceChanged && (
              <div className="text-sm text-orange-600">Price has changed</div>
            )}
            {item.quantityChanged && (
              <div className="text-sm text-orange-600">Quantity adjusted due to stock</div>
            )}
          </div>

          {/* Price and Quantity Controls */}
          <div className="mt-4 flex items-center justify-between">
            {/* Quantity Controls */}
            <div className="flex items-center gap-2">
              <button
                onClick={handleDecrease}
                disabled={isUpdating || item.quantity <= 1}
                className="w-8 h-8 rounded-md border border-gray-300 flex items-center justify-center hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                </svg>
              </button>
              <span className="w-12 text-center font-medium">{item.quantity}</span>
              <button
                onClick={handleIncrease}
                disabled={isUpdating || item.isOutOfStock}
                className="w-8 h-8 rounded-md border border-gray-300 flex items-center justify-center hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 4v16m8-8H4"
                  />
                </svg>
              </button>
            </div>

            {/* Price */}
            <div className="text-right">
              <div className="text-sm text-gray-500">
                ₹{item.unitPrice.toLocaleString('en-IN')} each
              </div>
              <div className="text-lg font-bold text-gray-900">
                ₹{subtotal.toLocaleString('en-IN')}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
