import { useState, useMemo, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProductCard from '../ProductCard/ProductCard'
import { products } from '../../data/products'

const HERO = {
  All: {
    kicker: '⚡ DEALVOLT EXCLUSIVE',
    headline: 'ALL DEALS.\nONE PLACE.',
    sub: 'Premium tech at 99% off MRP — limited time only.',
    bg: '#0e3767',
    accent: '#ffe500',
    imgUrl: '/images/banners/mobiles-banner.jpg',
  },
  Mobiles: {
    kicker: '📱 MOBILES',
    headline: 'FLAGSHIP\nPHONES.',
    sub: 'iPhones, Galaxy, Pixel & more — 99% off MRP.',
    bg: '#0a2540',
    accent: '#00d4ff',
    imgUrl: '/images/banners/electronics-banner.jpg',
  },
  Electronics: {
    kicker: '💻 ELECTRONICS',
    headline: 'PREMIUM\nTECH.',
    sub: 'MacBooks, TVs, Headphones & more — 99% off MRP.',
    bg: '#1a0533',
    accent: '#a855f7',
    imgUrl: '/images/banners/laptops-banner.jpg',
  },
}

function ListingHero({ category, count, searchQuery, onClear }) {
  const hero = HERO[category] || HERO.All
  return (
    <div className="listing-hero" style={{ background: hero.bg }}>
      <img src={hero.imgUrl} alt="" className="listing-hero-img" />
      <div className="listing-hero-overlay" />
      <div className="listing-hero-content">
        <p className="listing-hero-kicker" style={{ color: hero.accent }}>
          {searchQuery ? `🔍 SEARCH RESULTS` : hero.kicker}
        </p>
        <h1 className="listing-hero-h1">
          {searchQuery
            ? <>Results for<br />"{searchQuery}"</>
            : hero.headline.split('\n').map((line, i) => (
                <span key={i}>{line}<br /></span>
              ))
          }
        </h1>
        <p className="listing-hero-sub">
          {searchQuery
            ? `${count} product${count !== 1 ? 's' : ''} found`
            : hero.sub}
        </p>
        <div className="listing-hero-actions">
          {searchQuery ? (
            <button
              type="button"
              className="listing-hero-btn"
              style={{ background: '#fff', color: '#212121' }}
              onClick={onClear}
            >
              ✕ Clear Search
            </button>
          ) : (
            <>
              <span className="listing-hero-badge" style={{ background: hero.accent, color: '#212121' }}>
                99% OFF MRP
              </span>
              <span className="listing-hero-count">
                {count} product{count !== 1 ? 's' : ''} available
              </span>
            </>
          )}
        </div>
      </div>
      <div className="listing-hero-price">
        <span>SAVE UP TO</span>
        <strong style={{ color: hero.accent }}>99%</strong>
        <small>OFF MRP</small>
      </div>
    </div>
  )
}

function BrandSection({ brand, items }) {
  return (
    <div className="brand-section">
      <div className="brand-section-header">
        <h2 className="brand-section-title">{brand}</h2>
        <span className="brand-section-count">
          {items.length} product{items.length !== 1 ? 's' : ''}
        </span>
      </div>
      <div className="product-grid listing-grid">
        {items.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}

export default function ProductListing() {
  const [searchParams, setSearchParams] = useSearchParams()

  const urlCategory = searchParams.get('category') || 'All'
  const urlQuery    = searchParams.get('q') || ''

  const [activeCategory, setActiveCategory] = useState(
    ['All', 'Mobiles', 'Electronics'].includes(urlCategory) ? urlCategory : 'All'
  )
  const [searchQuery, setSearchQuery] = useState(urlQuery)

  useEffect(() => {
    const cat = searchParams.get('category') || 'All'
    const q   = searchParams.get('q') || ''
    setActiveCategory(['All', 'Mobiles', 'Electronics'].includes(cat) ? cat : 'All')
    setSearchQuery(q)
  }, [searchParams])

  const filtered = useMemo(() => {
    let list = products

    if (activeCategory !== 'All') {
      list = list.filter((p) => p.category === activeCategory)
    }

    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase()
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          (p.subcategory && p.subcategory.toLowerCase().includes(q)) ||
          (p.description && p.description.toLowerCase().includes(q)) ||
          (p.specs && p.specs.some(s => s.toLowerCase().includes(q))) ||
          (p.specifications && p.specifications.some(s => s.toLowerCase().includes(q)))
      )
    }

    return list
  }, [activeCategory, searchQuery])

  const brandGroups = useMemo(() => {
    if (searchQuery.trim()) return null
    const groups = {}
    filtered.forEach((p) => {
      if (!groups[p.brand]) groups[p.brand] = []
      groups[p.brand].push(p)
    })
    return groups
  }, [filtered, searchQuery])

  const handleClearSearch = () => {
    setSearchQuery('')
    setSearchParams({})
  }

  return (
    <section className="listing-section">

      {/* ── Big Hero Banner ── */}
      <ListingHero
        category={activeCategory}
        count={filtered.length}
        searchQuery={searchQuery}
        onClear={handleClearSearch}
      />

      {/* ── Products ── */}
      <div className="container" style={{ paddingTop: 28, paddingBottom: 40 }}>

        {filtered.length === 0 && (
          <div className="no-results">
            <div style={{ fontSize: '3rem', marginBottom: 8 }}>🔍</div>
            <h3>No products found</h3>
            <p>Try "Apple", "Sony", "Laptop" or "Mobiles".</p>
            <button
              className="primary-button"
              style={{ marginTop: 14 }}
              onClick={handleClearSearch}
            >
              View All Products
            </button>
          </div>
        )}

        {/* Brand-grouped (default) */}
        {brandGroups && Object.keys(brandGroups).length > 0 && (
          <div className="brand-groups">
            {Object.entries(brandGroups).map(([brand, items]) => (
              <BrandSection key={brand} brand={brand} items={items} />
            ))}
          </div>
        )}

        {/* Flat grid (search results) */}
        {!brandGroups && filtered.length > 0 && (
          <div className="product-grid listing-grid">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
