# NEXUSSHOP Frontend

Modern React-based e-commerce frontend built with Vite, React Router, React Query, and TailwindCSS.

## 🚀 Features

### ✅ Implemented
- **Authentication Module**
  - User login with JWT tokens
  - User registration (buyer/seller)
  - Automatic token refresh
  - Protected routes
  - Cookie-based refresh token management

- **Product Module**
  - Product search with filters (keyword, category, brand, price range, stock status)
  - Product listing with pagination
  - Product detail pages
  - Image galleries
  - Category navigation

- **UI/UX**
  - Responsive design (mobile, tablet, desktop)
  - Modern TailwindCSS styling
  - Loading skeletons
  - Error handling
  - Search functionality in navbar
  - User dropdown menu

### 📋 Project Structure

```
src/
├── api/
│   ├── axiosClient.js          # Axios instances with JWT interceptor
│   ├── authAPI.js              # Auth service endpoints
│   └── productAPI.js           # Product & Inventory endpoints
├── components/
│   ├── layout/
│   │   ├── Navbar.jsx          # Navigation with search
│   │   ├── Footer.jsx          # Footer component
│   │   └── MainLayout.jsx      # Layout wrapper
│   ├── products/
│   │   ├── ProductCard.jsx     # Product card component
│   │   ├── ProductGrid.jsx     # Grid layout for products
│   │   └── ProductCardSkeleton.jsx  # Loading skeleton
│   └── ProtectedRoute.jsx      # Route guard component
├── context/
│   └── AuthContext.jsx         # Global auth state
├── hooks/
│   └── useProducts.js          # React Query hooks for products
├── pages/
│   ├── auth/
│   │   ├── Login.jsx           # Login page
│   │   └── Register.jsx        # Registration page
│   ├── products/
│   │   ├── ProductSearch.jsx   # Search/listing page
│   │   └── ProductDetail.jsx   # Product detail page
│   └── Home.jsx                # Homepage
├── App.jsx                     # Main app with routing
├── main.jsx                    # Entry point
└── index.css                   # Global styles
```

## 🛠️ Tech Stack

- **React 18** - UI library
- **Vite** - Build tool
- **React Router v6** - Routing
- **React Query (TanStack Query)** - Server state management
- **Axios** - HTTP client
- **TailwindCSS** - Styling
- **JWT** - Authentication

## 📦 Installation

1. **Install dependencies**
```bash
npm install
```

2. **Configure API URLs**
   
   Edit `src/api/axiosClient.js` to match your API Gateway:

```javascript
const AUTH_BASE_URL = 'http://localhost:8081/api/v1';
const PRODUCT_BASE_URL = 'http://localhost:8082/api/v1';
```

Or update the Vite proxy in `vite.config.js`:

```javascript
server: {
  port: 3000,
  proxy: {
    '/api': {
      target: 'http://localhost:8080', // Your API Gateway
      changeOrigin: true,
    },
  },
}
```

3. **Run development server**
```bash
npm run dev
```

The app will be available at `http://localhost:3000`

## 🔐 Authentication Flow

1. **Login**: User enters credentials → JWT access token stored in localStorage
2. **Refresh Token**: Automatically sent via httpOnly cookie
3. **Token Refresh**: Axios interceptor catches 401 → calls `/auth/refresh` → retries request
4. **Logout**: Clears localStorage and calls logout endpoint

## 🎨 Key Components

### Axios Interceptor
- Automatically attaches JWT Bearer token to all requests
- Handles token refresh on 401 errors
- Redirects to login on refresh failure

### Protected Routes
- Blocks unauthenticated users from accessing protected pages
- Redirects authenticated users away from login/register

### React Query Hooks
- `useSearchProducts()` - Search products with filters
- `useProduct()` - Get single product by ID
- `useInventory()` - Get inventory details
- `useReserveInventory()` - Reserve inventory mutation

## 🔧 API Integration

### Auth Endpoints
```javascript
POST /api/v1/auth/signin
POST /api/v1/auth/register
POST /api/v1/auth/refresh
POST /api/v1/auth/logout
```

### Product Endpoints
```javascript
GET  /api/v1/products/search
GET  /api/v1/products/{id}
GET  /api/v1/products/details
POST /api/v1/products
```

### Inventory Endpoints
```javascript
GET  /api/v1/inventory/{id}
POST /api/v1/inventory/{id}/reserve
POST /api/v1/inventory/{id}/confirm
POST /api/v1/inventory/{id}/release
POST /api/v1/inventory/createInventory
```

## 🎯 Usage Examples

### Search Products
```javascript
import { useSearchProducts } from './hooks/useProducts';

const { data, isLoading } = useSearchProducts({
  keyword: 'laptop',
  category: 'electronics',
  minPrice: 30000,
  maxPrice: 80000,
  inStock: true,
  sort: 'price_asc',
  page: 0,
  size: 12
});
```

### Reserve Inventory
```javascript
import { useReserveInventory } from './hooks/useProducts';

const { mutate: reserve } = useReserveInventory();

reserve({
  inventoryId: 123,
  data: {
    orderId: 'uuid-here',
    quantity: 2
  }
});
```

## 📱 Responsive Design

- **Mobile**: < 640px (single column, hamburger menu)
- **Tablet**: 640px - 1024px (2 columns)
- **Desktop**: > 1024px (3-4 columns)

## 🚧 Future Enhancements

- [ ] Shopping cart functionality
- [ ] Wishlist feature
- [ ] Order management
- [ ] User profile management
- [ ] Payment integration (Razorpay)
- [ ] Product reviews and ratings
- [ ] Advanced filtering (multi-brand, rating)
- [ ] Product recommendations
- [ ] Seller dashboard

## 🐛 Known Issues

- None currently

## 📝 Environment Variables

Create a `.env` file for environment-specific configuration:

```env
VITE_API_GATEWAY_URL=http://localhost:8080
VITE_AUTH_SERVICE_URL=http://localhost:8081
VITE_PRODUCT_SERVICE_URL=http://localhost:8082
```

Update `axiosClient.js` to use these:

```javascript
const AUTH_BASE_URL = import.meta.env.VITE_AUTH_SERVICE_URL + '/api/v1';
const PRODUCT_BASE_URL = import.meta.env.VITE_PRODUCT_SERVICE_URL + '/api/v1';
```

## 🤝 Contributing

1. Follow the existing code structure
2. Use TailwindCSS for styling
3. Create reusable components
4. Add proper error handling
5. Test on mobile devices

## 📄 License

MIT

## 👨‍💻 Developer Notes

- JWT tokens stored in localStorage (consider httpOnly cookies for production)
- Refresh tokens handled via cookies
- All API calls go through axios interceptors
- React Query handles caching and refetching
- Protected routes use AuthContext
- Search uses URL query parameters for deep linking
