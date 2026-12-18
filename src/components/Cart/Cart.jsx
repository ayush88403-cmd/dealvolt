import { useNavigate } from 'react-router-dom'
import { useCart } from '../../context/CartContext'

export default function Cart() {
  const navigate = useNavigate()
  const { items, subtotal, savings, updateQty, removeFromCart, clearCart } = useCart()

  if (items.length === 0) {
    return (
      <section className="section-block">
        <div className="container">
          <div className="empty-page">
            <div className="empty-icon">🛒</div>
            <h2>Your cart is empty</h2>
            <p>Add items to get started</p>
            <button
              type="button"
              className="primary-button"
              style={{ marginTop: 16 }}
              onClick={() => navigate('/')}
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="section-block cart-section dealvolt-cart">
      <div className="container cart-layout">
        <div className="cart-list">
          <div className="cart-list-heading">
            <div>
              <div className="breadcrumbs">
                Home <span>›</span> Cart
              </div>
              <h2>Your Cart ({items.length} {items.length === 1 ? 'item' : 'items'})</h2>
            </div>
            <button
              type="button"
              className="mini-link danger"
              onClick={clearCart}
            >
              Clear all
            </button>
          </div>

          {items.map((item) => (
            <div key={item.id} className="cart-item">
              <img
                src={item.thumbnail || item.image}
                alt={item.name}
                className="cart-item-image"
                onError={(event) => { event.currentTarget.hidden = true }}
              />
              <div className="cart-item-details">
                <h3>{item.name}</h3>
                <div className="cart-price-row">
                  <strong>₹{(item.price * item.quantity).toLocaleString('en-IN')}</strong>
                  <span className="line-through">
                    ₹{((item.originalPrice ?? item.mrp ?? item.price) * item.quantity).toLocaleString('en-IN')}
                  </span>
                  <span className="discount-badge">{item.discount}% OFF</span>
                </div>
                <p className="cart-delivery">✓ Free delivery · In stock</p>
                <div className="cart-actions-row">
                  <div className="qty-box">
                    <button
                      type="button"
                      onClick={() => updateQty(item.id, item.quantity - 1)}
                    >
                      −
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateQty(item.id, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                  <button
                    type="button"
                    className="mini-link danger"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <aside className="price-summary">
          <h3>Price Details</h3>
          <div className="summary-row">
            <span>Price ({items.reduce((s, i) => s + i.quantity, 0)} items)</span>
            <span>₹{(subtotal + savings).toLocaleString('en-IN')}</span>
          </div>
          <div className="summary-row">
            <span>Discount</span>
            <span className="free-text">−₹{savings.toLocaleString('en-IN')}</span>
          </div>
          <div className="summary-row">
            <span>Delivery charge</span>
            <span className="free-text">Free</span>
          </div>
          <div className="summary-row total">
            <span>Total Amount</span>
            <strong>₹{subtotal.toLocaleString('en-IN')}</strong>
          </div>
          <p className="cart-summary-note">
            You save ₹{savings.toLocaleString('en-IN')} on this order 🎉
          </p>
          <button
            type="button"
            className="primary-button full-width"
            style={{ marginTop: 14 }}
            onClick={() => navigate('/checkout')}
          >
            PROCEED TO CHECKOUT
          </button>
        </aside>
      </div>
    </section>
  )
}
