import { useNavigate } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import ProductCard from '../ProductCard/ProductCard'

export default function Wishlist() {
  const navigate = useNavigate()
  const { wishlist = [], addToCart } = useCart()

  if (!wishlist || wishlist.length === 0) {
    return (
      <section className="section-block">
        <div className="container">
          <div className="empty-page">
            <div className="empty-icon">♡</div>
            <h2>Your wishlist is empty</h2>
            <p>Save items you love and come back to them anytime.</p>
            <button
              type="button"
              className="primary-button"
              style={{ marginTop: 16 }}
              onClick={() => navigate('/')}
            >
              Browse Deals
            </button>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="section-block wishlist-section">
      <div className="container">
        <div className="wishlist-header">
          <div>
            <h1 className="wishlist-title">My Wishlist</h1>
            <p className="wishlist-sub">{wishlist.length} saved item{wishlist.length !== 1 ? 's' : ''}</p>
          </div>
        </div>

        <div className="product-grid wishlist-grid">
          {wishlist.map((item) => (
            <ProductCard
              key={item.id}
              product={item}
              onAddToCart={() => addToCart(item)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
