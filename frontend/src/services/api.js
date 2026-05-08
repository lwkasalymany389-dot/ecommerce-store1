import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost/ecommerce-store1/backend/public/api'

const api = axios.create({
  baseURL: API_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
})

// Request interceptor
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    
    // Set language header
    const language = localStorage.getItem('language') || 'en'
    config.headers['Accept-Language'] = language
    
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor
api.interceptors.response.use(
  (response) => {
    return response
  },
  (error) => {
    if (error.response) {
      // Handle specific error codes
      if (error.response.status === 401) {
        // Token expired or invalid
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        window.location.href = '/login'
      }
      
      if (error.response.status === 403) {
        // Forbidden
        console.error('Access forbidden:', error.response.data)
      }
      
      if (error.response.status === 422) {
        // Validation error
        console.error('Validation error:', error.response.data)
      }
      
      if (error.response.status === 404) {
        // Not found
        console.error('Resource not found:', error.response.data)
      }
    }
    
    return Promise.reject(error)
  }
)

// Auth API
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
  logout: () => api.post('/auth/logout'),
  refresh: () => api.post('/auth/refresh'),
  getProfile: () => api.get('/auth/profile'),
  updateProfile: (data) => api.put('/auth/profile', data),
  changePassword: (data) => api.post('/auth/change-password', data),
}

// Products API
export const productsAPI = {
  getAll: (params) => api.get('/products', { params }),
  getBySlug: (slug) => api.get(`/products/${slug}`),
  getFeatured: (limit) => api.get('/products/featured', { params: { limit } }),
  getLatest: (limit) => api.get('/products/latest', { params: { limit } }),
  search: (params) => api.get('/products/search', { params }),
  getByCategory: (slug, params) => api.get(`/products/category/${slug}`, { params }),
  getBrands: () => api.get('/products/brands'),
}

// Categories API
export const categoriesAPI = {
  getAll: (params) => api.get('/categories', { params }),
  getBySlug: (slug) => api.get(`/categories/${slug}`),
  getTree: () => api.get('/categories/tree'),
  getFeatured: (limit) => api.get('/categories/featured', { params: { limit } }),
}

// Cart API
export const cartAPI = {
  getCart: (sessionId) => api.get('/cart', { params: { session_id: sessionId } }),
  addToCart: (data) => api.post('/cart/add', data),
  updateItem: (id, data) => api.put(`/cart/${id}`, data),
  removeItem: (id) => api.delete(`/cart/${id}`),
  clearCart: () => api.delete('/cart'),
  getSummary: (sessionId) => api.get('/cart/summary', { params: { session_id: sessionId } }),
}

// Wishlist API
export const wishlistAPI = {
  getWishlist: () => api.get('/wishlist'),
  addToWishlist: (data) => api.post('/wishlist/add', data),
  removeFromWishlist: (productId) => api.delete(`/wishlist/${productId}`),
  toggleWishlist: (data) => api.post('/wishlist/toggle', data),
  clearWishlist: () => api.delete('/wishlist'),
  checkWishlist: (productId) => api.get('/wishlist/check', { params: { product_id: productId } }),
  getCount: () => api.get('/wishlist/count'),
}

// Orders API
export const ordersAPI = {
  getOrders: (params) => api.get('/orders', { params }),
  getOrder: (orderNumber) => api.get(`/orders/${orderNumber}`),
  createOrder: (data) => api.post('/orders', data),
  cancelOrder: (orderNumber) => api.post(`/orders/${orderNumber}/cancel`),
  trackOrder: (orderNumber) => api.get(`/orders/${orderNumber}/track`),
}

// Reviews API
export const reviewsAPI = {
  getReviews: (productId, params) => api.get(`/products/${productId}/reviews`, { params }),
  createReview: (data) => api.post('/reviews', data),
  updateReview: (id, data) => api.put(`/reviews/${id}`, data),
  deleteReview: (id) => api.delete(`/reviews/${id}`),
  markHelpful: (id) => api.post(`/reviews/${id}/helpful`),
  getUserReviews: (params) => api.get('/reviews/user', { params }),
}

export default api
