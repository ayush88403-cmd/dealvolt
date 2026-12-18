import catalogProducts from './catalog'

export const categories = [
  { name: 'Mobiles', icon: '📱' },
  { name: 'Laptops', icon: '💻' },
  { name: 'Tablets', icon: '📲' },
  { name: 'TVs', icon: '📺' },
  { name: 'Monitors', icon: '🖥️' },
  { name: 'Audio', icon: '🎧' },
  { name: 'Gaming', icon: '🎮' },
  { name: 'Cameras', icon: '📷' },
  { name: 'Smartwatches', icon: '⌚' },
  { name: 'Accessories', icon: '🔌' },
]

export const categoryCards = [
  { name: 'Smartphones', icon: '📱', count: '2 deals' },
  { name: 'Audio', icon: '🎧', count: '1 deal' },
  { name: 'Smartwatches', icon: '⌚', count: '1 deal' },
  { name: 'TVs', icon: '📺', count: '1 deal' },
  { name: 'Monitors', icon: '🖥️', count: '1 deal' },
  { name: 'Accessories', icon: '⌨️', count: '1 deal' },
]

// This legacy module intentionally aliases the verified catalogue so every
// component, including unused routes, uses the same product-to-image mapping.
export const products = catalogProducts
export const deals = catalogProducts.filter((product) => product.isHotDeal)
export const cartItems = catalogProducts.slice(0, 2).map((product) => ({ ...product, quantity: 1 }))
export const wishlist = catalogProducts.slice(0, 4)

export const orders = [
  { id: 'DV-48218', status: 'Delivered', payment: 'Paid', items: 'Apple iPhone 15 × 1', total: 69900, date: '18 Aug 2026' },
  { id: 'DV-48229', status: 'Out for delivery', payment: 'UPI Paid', items: 'Sony WH-1000XM5 × 1', total: 27990, date: '22 Aug 2026' },
]

export const reviews = [
  { name: 'Aman', rating: 5, comment: 'Excellent product presentation and premium packaging.' },
  { name: 'Riya', rating: 4, comment: 'Fast delivery and clear product information.' },
  { name: 'Karan', rating: 5, comment: 'The catalogue photography made the choice easy.' },
]
