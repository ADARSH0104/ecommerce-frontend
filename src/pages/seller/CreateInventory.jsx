import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { inventoryAPI } from '../../api/productAPI';
import { useAuth } from '../../context/AuthContext';

const CreateInventory = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [formData, setFormData] = useState({
    productId: '',
    sellerId: '',
    price: '',
  });

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Check if user is a seller
  if (user?.role !== 'SELLER' && user?.role !== 'ROLE_SELLER') {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
          <h2 className="text-2xl font-bold text-red-800 mb-2">Access Denied</h2>
          <p className="text-red-600">Only sellers can create inventory.</p>
        </div>
      </div>
    );
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Validation
    if (!formData.productId || !formData.sellerId || !formData.price) {
      setError('All fields are required');
      return;
    }

    const price = parseFloat(formData.price);
    if (isNaN(price) || price <= 0) {
      setError('Price must be a positive number');
      return;
    }

    setIsLoading(true);

    try {
      const data = {
        productId: parseInt(formData.productId),
        sellerId: parseInt(formData.sellerId),
        price: price,
      };

      await inventoryAPI.createInventory(data);
      
      setSuccess('Inventory created successfully!');
      
      // Reset form
      setFormData({
        productId: '',
        sellerId: '',
        price: '',
      });

      // Redirect after 2 seconds
      setTimeout(() => {
        navigate('/seller/inventory');
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create inventory');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-white rounded-lg shadow-md p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Create Inventory</h1>

        {success && (
          <div className="mb-6 bg-green-50 border border-green-200 rounded-lg p-4">
            <p className="text-green-800">{success}</p>
          </div>
        )}

        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4">
            <p className="text-red-800">{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Product ID */}
          <div>
            <label htmlFor="productId" className="block text-sm font-medium text-gray-700 mb-2">
              Product ID *
            </label>
            <input
              type="number"
              id="productId"
              name="productId"
              value={formData.productId}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Enter product ID"
              required
            />
            <p className="text-sm text-gray-500 mt-1">
              The ID of the product you want to add inventory for
            </p>
          </div>

          {/* Seller ID */}
          <div>
            <label htmlFor="sellerId" className="block text-sm font-medium text-gray-700 mb-2">
              Seller ID *
            </label>
            <input
              type="number"
              id="sellerId"
              name="sellerId"
              value={formData.sellerId}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Enter your seller ID"
              required
            />
            <p className="text-sm text-gray-500 mt-1">
              Your unique seller identifier
            </p>
          </div>

          {/* Price */}
          <div>
            <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-2">
              Price (₹) *
            </label>
            <input
              type="number"
              id="price"
              name="price"
              step="0.01"
              min="0"
              value={formData.price}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Enter price"
              required
            />
            <p className="text-sm text-gray-500 mt-1">
              Initial price for this inventory listing
            </p>
          </div>

          {/* Info Box */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h3 className="font-semibold text-blue-900 mb-2">Note:</h3>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• Initial stock quantity will be set to 0</li>
              <li>• You can add stock after creating the inventory</li>
              <li>• Price can be updated later using the inventory management page</li>
            </ul>
          </div>

          {/* Submit Buttons */}
          <div className="flex gap-4">
            <button
              type="submit"
              disabled={isLoading}
              className="flex-1 bg-indigo-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Creating...' : 'Create Inventory'}
            </button>
            <button
              type="button"
              onClick={() => navigate('/seller/inventory')}
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateInventory;
