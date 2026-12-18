import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Rating from '../Rating'
import PriceDisplay from '../PriceDisplay'
import StockIndicator from '../StockIndicator'
import { useCart } from '../../context/CartContext'

export default function ProductCard({
  product,
  onSelect,
  onBuyNow,
  onAddToCart,
  compact = false,
}) {
  const navigate = useNavigate()
  const { addToCart, toggleWishlist, isInWishlist } = useCart()
  const [added, setAdded] = useState(false)
  const [selectedAngle, setSelectedAngle] = useState(0)
  const isWishlisted = isInWishlist ? isInWishlist(product.id) : false

  const price = product.price

  const originalPrice =
    product.originalPrice ??
    product.mrp ??
    product.oldPrice

  const discount =
    product.discountPercentage ??
    product.discount

  const discountValue =
    typeof discount === 'string'
      ? Number(discount.replace(/[^0-9.]/g, ''))
      : Number(discount || 0)

  const reviewCount =
    product.reviewCount ??
    product.reviews ??
    0

  const formattedPrice =
    typeof price === 'number'
      ? `₹${price.toLocaleString('en-IN')}`
      : price

  const formattedOriginalPrice =
    typeof originalPrice === 'number'
      ? `₹${originalPrice.toLocaleString('en-IN')}`
      : originalPrice

  const handleAddToCart = (event) => {
    event.preventDefault()
    event.stopPropagation()
    if (onAddToCart) {
      onAddToCart(product)
    } else {
      addToCart(product)
    }
    setAdded(true)
    setTimeout(() => setAdded(false), 1800)
  }

  const handleBuyNow = (event) => {
    event.preventDefault()
    event.stopPropagation()
    addToCart(product)
    if (onBuyNow) {
      onBuyNow(product)
    } else {
      navigate('/cart')
    }
  }

  const handleWishlist = (event) => {
    event.preventDefault()
    event.stopPropagation()
    if (toggleWishlist) toggleWishlist(product)
  }

  const handleSelect = () => {
    if (onSelect) {
      onSelect(product)
    } else {
      navigate(`/product/${product.id}`)
    }
  }

  const handleKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      if (onSelect) {
        onSelect(product)
      } else {
        navigate(`/product/${product.id}`)
      }
    }
  }

  return (
    <article
      className={`product-card marketplace-card ${compact ? 'compact-card' : ''
        }`}
      style={{ cursor: 'pointer' }}
      role="link"
      tabIndex={0}
      onClick={handleSelect}
      onKeyDown={handleKeyDown}
    >
      <span className="product-deal-badge">
        {product.badge ||
          (discountValue >= 70
            ? 'HOT DEAL'
            : 'DEAL')}
      </span>

      <button
        type="button"
        className={`wishlist-button ${isWishlisted ? 'active' : ''}`}
        aria-label={isWishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
        title={isWishlisted ? 'Remove from Wishlist' : 'Save to Wishlist'}
        onClick={handleWishlist}
      >
        {isWishlisted ? '❤️' : '♡'}
      </button>

      <div className="product-image-wrap" style={{ position: 'relative' }}>
        <img
          src={
            (product.images && product.images[selectedAngle]) ||
            product.thumbnail ||
            product.image
          }
          alt={product.name}
          className="product-image"
          onError={(event) => {
            event.currentTarget.src = '/images/placeholder.jpg'
          }}
        />

        {product.images && product.images.length > 1 && (
          <div className="card-angle-options" onClick={(e) => e.stopPropagation()}>
            {product.images.slice(0, 3).map((img, idx) => (
              <button
                key={idx}
                type="button"
                className={`card-angle-thumb ${selectedAngle === idx ? 'active' : ''}`}
                title={`Angle ${idx + 1}`}
                onClick={(e) => {
                  e.stopPropagation()
                  setSelectedAngle(idx)
                }}
                onMouseEnter={() => setSelectedAngle(idx)}
              >
                <img src={img} alt="" />
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="product-body">
        <h3>{product.name}</h3>

        {product.brand ? (
          <div className="product-brand">
            {product.brand}
          </div>
        ) : null}

        <Rating
          value={product.rating || 4.3}
          reviewsCount={reviewCount}
        />

        <PriceDisplay
          price={formattedPrice}
          originalPrice={formattedOriginalPrice}
          discount={discountValue}
        />

        <div className="product-supporting-info">
          {product.delivery ||
            'Free delivery on selected items'}
        </div>

        {product.stock !== undefined &&
          product.stock !== null ? (
          <StockIndicator
            stock={product.stock}
          />
        ) : null}

        <div
          className="product-actions"
          onClick={(event) =>
            event.stopPropagation()
          }
        >
          <button
            type="button"
            className={`cart-button${added ? ' cart-button--added' : ''}`}
            onClick={handleAddToCart}
          >
            {added ? '✓ Added!' : 'Add to Cart'}
          </button>

          <button
            type="button"
            className="buy-now-button"
            onClick={handleBuyNow}
          >
            Buy Now
          </button>
        </div>

        <small className="demo-card-note">
          Concept UI - Not real sale price
        </small>
      </div>
    </article>
  )
}