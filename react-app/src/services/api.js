import axios from 'axios';

const API_BASE_URL = 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Products API
export const productsAPI = {
  getAll: (params = {}) => api.get('/products', { params }),
  getById: (id) => api.get(`/products/${id}`),
  getReviews: (id) => api.get(`/products/${id}/reviews`),
};

// Cart API
export const cartAPI = {
  add: (userId, productId, quantity = 1) => 
    api.post('/cart', { userId, productId, quantity }),
  get: (userId) => api.get(`/cart/${userId}`),
  remove: (userId, productId) => 
    api.delete(`/cart/${userId}/${productId}`),
};

// Wishlist API
export const wishlistAPI = {
  add: (userId, productId) => 
    api.post('/wishlist', { userId, productId }),
  remove: (userId, productId) => 
    api.delete(`/wishlist/${userId}/${productId}`),
  get: (userId) => api.get(`/wishlist/${userId}`),
};

// Orders API
export const ordersAPI = {
  create: (orderData) => api.post('/orders', orderData),
  get: (userId) => api.get(`/orders/${userId}`),
};

// Auth API
export const authAPI = {
  login: (email, password) => api.post('/auth/login', { email, password }),
  register: (name, email, password) => api.post('/auth/register', { name, email, password }),
  logout: () => api.post('/auth/logout'),
  getProfile: () => api.get('/auth/profile'),
};

// Static data fallback
export const staticData = {
  products: [
    {
      id: 1,
      name: "iPhone 15 Pro",
      description: "Новый флагман с титановым корпусом и камерой 48 МП",
      price: 99999,
      image_url: "/images/iPhone 15 Pro.jpg",
      brand: "Apple",
      category: "smartphones",
      rating: 4.8,
      reviewCount: 156,
      specs: { "Экран": "6.1\" Super Retina XDR", "Процессор": "A17 Pro", "Память": "128 ГБ" }
    },
    {
      id: 2,
      name: "MacBook Air M2",
      description: "Мощный и легкий ноутбук для работы и творчества",
      price: 129999,
      image_url: "/images/MacBook Air M2.jpg",
      brand: "Apple",
      category: "laptops",
      rating: 4.9,
      reviewCount: 89,
      specs: { "Экран": "13.6\" Liquid Retina", "Процессор": "Apple M2", "ОЗУ": "8 ГБ" }
    },
    {
      id: 3,
      name: "AirPods Pro 2",
      description: "Беспроводные наушники с шумоподавлением",
      price: 24999,
      image_url: "/images/AirPods Pro 2.jpg",
      brand: "Apple",
      category: "headphones",
      rating: 4.7,
      reviewCount: 203,
      specs: { "Тип": "Беспроводные", "Батарея": "до 6 часов", "Шумоподавление": "Да" }
    },
    {
      id: 4,
      name: "Samsung Galaxy S24",
      description: "Инновационный смартфон с ИИ-функциями",
      price: 89999,
      image_url: "/images/Samsung Galaxy S24.jpg",
      brand: "Samsung",
      category: "smartphones",
      rating: 4.6,
      reviewCount: 127,
      specs: { "Экран": "6.2\" Dynamic AMOLED", "Процессор": "Snapdragon 8 Gen 3", "Камера": "50 МП" }
    },
    {
      id: 5,
      name: "iPad Pro M2",
      description: "Профессиональный планшет для творчества",
      price: 79999,
      image_url: "/images/iPad Pro M2.jpg",
      brand: "Apple",
      category: "tablets",
      rating: 4.8,
      reviewCount: 95,
      specs: { "Экран": "11\" Liquid Retina", "Процессор": "Apple M2", "Память": "128 ГБ" }
    },
    {
      id: 6,
      name: "Sony WH-1000XM5",
      description: "Наушники с лучшим шумоподавлением",
      price: 34999,
      image_url: "/images/Sony WH-1000XM5.jpg",
      brand: "Sony",
      category: "headphones",
      rating: 4.9,
      reviewCount: 178,
      specs: { "Тип": "Накладные", "Батарея": "до 30 часов", "Шумоподавление": "Да" }
    }
  ]
};

export default api;