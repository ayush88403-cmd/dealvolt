import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Rating from '../Rating'
import PriceDisplay from '../PriceDisplay'
import ProductCard from '../ProductCard/ProductCard'
import { products, reviews } from '../../data/products'
import { useCart } from '../../context/CartContext'

export default function ProductDetails({
  product: selectedProduct,
  onAddToCart,
  onBuyNow,
  onSelect,
}) {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart, address, toggleWishlist, isInWishlist } = useCart()
  const [added, setAdded] = useState(false)

  const product =
    selectedProduct || products.find((item) => item.id === id) || products[0]

  const isWishlisted = Boolean(isInWishlist && product?.id && isInWishlist(product.id))

  const handleWishlist = (e) => {
    e?.preventDefault()
    e?.stopPropagation()
    if (toggleWishlist && product) {
      toggleWishlist(product)
    }
  }

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [product?.id])

  const related = products
    .filter((item) => item.id !== product.id)
    .slice(0, 3)

  const images = (Array.isArray(product.images) && product.images.length > 0)
    ? product.images
    : [product.thumbnail || product.image].filter(Boolean)

  const [activeImage, setActiveImage] =
    useState(0)

  const currentImage =
    images[activeImage] || images[0]

  const handlePreviousImage = () => {
    setActiveImage((current) =>
      current === 0
        ? images.length - 1
        : current - 1
    )
  }

  const handleNextImage = () => {
    setActiveImage((current) =>
      current === images.length - 1
        ? 0
        : current + 1
    )
  }

  const handleAddToCart = () => {
    if (onAddToCart) {
      onAddToCart(product)
    } else {
      addToCart(product)
      setAdded(true)
      setTimeout(() => setAdded(false), 1800)
    }
  }

  const handleBuyNow = () => {
    if (onBuyNow) {
      onBuyNow(product)
    } else {
      addToCart(product)
      navigate('/cart')
    }
  }

  if (!product) {
    return (
      <section className="section-block">
        <div className="container">
          <div className="empty-page">
            <div className="empty-icon">
              📦
            </div>

            <h2>
              Product not found
            </h2>

            <p>
              This product is currently
              unavailable.
            </p>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="section-block details-section">
      <div className="container">

        <div className="details-layout">

          {/* PRODUCT GALLERY */}
          <div className="details-gallery">

            <div className="detail-main-image-wrap" style={{ position: 'relative' }}>
              <button
                type="button"
                className={`wishlist-button ${isWishlisted ? 'active' : ''}`}
                aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
                title={isWishlisted ? 'Remove from Wishlist' : 'Save to Wishlist'}
                onClick={handleWishlist}
                style={{ top: 12, right: 12, zIndex: 5 }}
              >
                {isWishlisted ? '❤️' : '♡'}
              </button>

              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    className="gallery-control previous"
                    aria-label="Previous image"
                    onClick={
                      handlePreviousImage
                    }
                  >
                    ‹
                  </button>

                  <button
                    type="button"
                    className="gallery-control next"
                    aria-label="Next image"
                    onClick={
                      handleNextImage
                    }
                  >
                    ›
                  </button>
                </>
              )}

              <img
                src={currentImage}
                alt={product.name}
                className="detail-main-image"
                onError={(event) => {
                  event.currentTarget.hidden =
                    true
                }}
              />
            </div>

            {/* THUMBNAILS */}
            <div className="detail-thumbnails">
              {images.map(
                (image, index) => (
                  <button
                    key={`${image}-${index}`}
                    type="button"
                    className={
                      activeImage === index
                        ? 'active'
                        : ''
                    }
                    onClick={() =>
                      setActiveImage(index)
                    }
                  >
                    <img
                      src={image}
                      alt=""
                      onError={(event) => {
                        event.currentTarget.hidden =
                          true
                      }}
                    />
                  </button>
                )
              )}
            </div>
          </div>

          {/* PRODUCT INFORMATION */}
          <div className="details-info">

            {product.brand && (
              <p className="detail-brand">
                {product.brand}
              </p>
            )}

            <p className="eyebrow accent">
              🔥 Mega Deal
            </p>

            <h2>
              {product.name}
            </h2>

            <Rating
              value={
                product.rating || 4.3
              }
              reviewsCount={
                product.reviewCount ??
                product.reviews ??
                0
              }
            />

            <div className="details-price-wrap">
              <PriceDisplay
                price={product.price}
                originalPrice={
                  product.originalPrice ??
                  product.mrp ??
                  product.oldPrice
                }
                discount={
                  product.discountPercentage ??
                  product.discount
                }
              />
            </div>

            <p className="details-description">
              {product.description ||
                'Premium quality product with excellent performance and value.'}
            </p>

            {/* SPECIFICATIONS */}
            {product.specs &&
              product.specs.length > 0 && (
                <ul className="spec-list">
                  {product.specs.map(
                    (spec, index) => (
                      <li
                        key={`${spec}-${index}`}
                      >
                        {spec}
                      </li>
                    )
                  )}
                </ul>
              )}

            {/* OFFERS */}
            <div className="offer-box">
              <strong>
                Available Offers
              </strong>

              <p>
                💳 Special offers on
                selected payment methods
              </p>

              <p>
                🚚 Free delivery on
                eligible orders
              </p>

              <p>
                🛡️ 7 Days replacement
                policy
              </p>
            </div>

            {/* DELIVERY */}
            <div className="delivery-box" style={{ background: '#f5f7fa', padding: 16, borderRadius: 8, margin: '16px 0' }}>
              <strong>
                📍 Delivery Details
              </strong>

              {address ? (
                <div style={{ marginTop: 8 }}>
                  <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--dv-success)', fontWeight: 700 }}>
                    ✓ This product will be delivered here to {address.name} ({address.city} - {address.pincode}) in {(() => {
                      const pin = address.pincode ? address.pincode.toString() : ''
                      const d = (pin.startsWith('1') || pin.startsWith('2')) ? 1 : (pin.startsWith('4') || pin.startsWith('5')) ? 3 : (pin.startsWith('7') || pin.startsWith('8')) ? 4 : 2
                      return `${d} ${d === 1 ? 'day' : 'days'}`
                    })()}.
                  </p>
                  <span style={{ fontSize: '0.78rem', color: 'var(--dv-text-muted)', display: 'block', marginTop: 4 }}>
                    Address: {address.flat}, {address.street}
                  </span>
                </div>
              ) : (
                <div style={{ marginTop: 8 }}>
                  <p style={{ margin: '0 0 8px', fontSize: '0.84rem', color: 'var(--dv-text-muted)' }}>
                    Add your delivery address to see dynamic shipping days for your area.
                  </p>
                  <button
                    type="button"
                    className="secondary-button"
                    style={{ minHeight: '28px', height: '28px', padding: '0 12px', fontSize: '0.78rem' }}
                    onClick={() => navigate('/select-address')}
                  >
                    Add Delivery Address
                  </button>
                </div>
              )}
            </div>

            {/* ACTIONS */}
            <div className="details-actions">

              <button
                type="button"
                className={`primary-button${added ? ' cart-button--added' : ''}`}
                onClick={
                  handleAddToCart
                }
              >
                {added ? '✓ Added!' : 'Add to Cart'}
              </button>

              <button
                type="button"
                className="secondary-button"
                onClick={
                  handleBuyNow
                }
              >
                Buy Now
              </button>

            </div>
          </div>
        </div>

        {/* INFORMATION PANELS */}
        <div className="info-panels">

          {/* DESCRIPTION */}
          <div className="panel">
            <h3>
              Product Description
            </h3>

            <p>
              {product.description ||
                'This product combines quality, performance and value to provide an excellent shopping experience.'}
            </p>
          </div>

          {/* SPECIFICATIONS */}
          <div className="panel">
            <h3>
              Specifications
            </h3>

            {product.specs &&
              product.specs.length > 0 ? (
              <ul>
                {product.specs.map(
                  (spec, index) => (
                    <li
                      key={`${spec}-${index}`}
                    >
                      {spec}
                    </li>
                  )
                )}
              </ul>
            ) : (
              <p>
                Specifications are not
                available.
              </p>
            )}
          </div>

          {/* REVIEWS */}
          <div className="panel">
            <h3>
              Reviews
            </h3>

            {reviews &&
              reviews.length > 0 ? (
              reviews.map(
                (review, index) => (
                  <div
                    key={`${review.name}-${index}`}
                    className="review-item"
                  >
                    <strong>
                      {review.name}
                    </strong>

                    <div className="mini-rating">
                      {'★'.repeat(
                        Number(
                          review.rating
                        ) || 0
                      )}

                      {'☆'.repeat(
                        Math.max(
                          0,
                          5 -
                          (Number(
                            review.rating
                          ) || 0)
                        )
                      )}
                    </div>

                    <p>
                      {review.comment}
                    </p>
                  </div>
                )
              )
            ) : (
              <p>
                No reviews available yet.
              </p>
            )}
          </div>
        </div>

        {/* RELATED PRODUCTS */}
        {related.length > 0 && (
          <div className="related-section">
            <h3>
              Related Products
            </h3>

            <div className="product-grid">
              {related.map((item) => (
                <ProductCard
                  key={item.id}
                  product={item}
                  compact
                  onSelect={onSelect}
                  onAddToCart={
                    onAddToCart
                  }
                  onBuyNow={onBuyNow}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}