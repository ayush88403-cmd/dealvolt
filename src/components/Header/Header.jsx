import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useCart } from '../../context/CartContext'

export default function Header() {
  const navigate = useNavigate()
  const location = useLocation()
  const isCart = location.pathname === '/cart'
  const { totalItems, wishlistCount = 0, address, user, saveUser, resetSession } = useCart()
  const [query, setQuery] = useState('')

  useEffect(() => {
    const params = new URLSearchParams(location.search)
    const q = params.get('q') || ''
    setQuery(q)
  }, [location.search])

  const handleSearch = () => {
    const q = query.trim()
    if (q) {
      navigate(`/products?q=${encodeURIComponent(q)}`)
    } else {
      navigate('/products')
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSearch()
  }

  const handleMobileLogin = () => {
    if (user) {
      if (window.confirm('Do you want to log out?')) {
        saveUser(null)
      }
    } else {
      navigate('/login')
    }
  }

  return (
    <header className="fk-header">
      <div className="container">
        {/* TOP BAR */}
        <div className="fk-topbar">
          <div className="fk-brand-group">
            <button className="fk-brand" type="button" onClick={() => navigate('/')}>
              <span className="fk-brand-mark">
                <img src="/dealvolt-icon.svg" alt="DealVolt" className="fk-brand-logo-img" />
              </span>
              <span>
                <span className="fk-brand-name">DealVolt</span>
                <span className="fk-brand-sub">Explore <span style={{ color: '#ffe500', fontWeight: 700, fontStyle: 'italic' }}>Deals ⚡</span></span>
              </span>
            </button>

            <button className="travel-pill" type="button" onClick={() => navigate('/products')}>
              Explore
            </button>

            <button
              className="fk-location"
              type="button"
              onClick={() => navigate('/select-address')}
              style={{
                background: 'none',
                border: 'none',
                color: '#fff',
                font: 'inherit',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                padding: '4px 8px',
                borderRadius: '4px',
                transition: 'background 0.2s',
                textDecoration: 'none'
              }}
              onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
              onMouseOut={(e) => e.currentTarget.style.background = 'none'}
            >
              📍 Deliver to:{' '}
              {address
                ? `${address.name}, ${address.city} - ${address.pincode}`
                : 'your location'}
            </button>
          </div>

          {/* Login button: strictly only on main screen */}
          {!isCart && (
            <div className="fk-topbar-right">
              {user ? (
                <button
                  type="button"
                  className="login-btn"
                  style={{
                    background: 'rgba(255, 255, 255, 0.16)',
                    color: '#fff',
                    border: '1px solid rgba(255, 255, 255, 0.35)',
                    minHeight: '32px',
                    padding: '4px 14px',
                    borderRadius: '4px',
                  }}
                  onClick={() => {
                    if (window.confirm('Do you want to log out?')) {
                      saveUser(null)
                    }
                  }}
                  title="Click to logout"
                >
                  👤 {user.name}
                </button>
              ) : (
                <button
                  type="button"
                  className="login-btn"
                  style={{
                    background: '#fff',
                    color: 'var(--dv-primary)',
                    minHeight: '32px',
                    padding: '4px 18px',
                    borderRadius: '4px',
                  }}
                  onClick={() => navigate('/login')}
                >
                  👤 Login
                </button>
              )}
            </div>
          )}
        </div>

        {/* MAIN BAR */}
        <div className="fk-mainbar">
          <div className="fk-search-box">
            <span className="fk-search-icon">⌕</span>

            <input
              id="header-search-input"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Search mobiles, laptops, headphones, brands…"
            />

            <button
              id="header-search-btn"
              type="button"
              className="search-submit"
              aria-label="Search"
              onClick={handleSearch}
            >
              🔍
            </button>
          </div>

          <nav className="fk-actions">
            {/* Login button shifted to top-right, removed here */}

            <button type="button" className="nav-link" onClick={() => navigate('/wishlist')}>
              ♡ Wishlist
              {wishlistCount > 0 && (
                <span className="cart-count-badge" style={{ background: '#ef4444', marginLeft: 6, minWidth: 18, height: 18, fontSize: '0.72rem', borderRadius: 9, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', padding: '0 4px' }}>
                  {wishlistCount}
                </span>
              )}
            </button>

            <button type="button" className="seller-link">
              Become a Seller
            </button>

            <button
              type="button"
              className="nav-link cart-link"
              onClick={() => navigate('/cart')}
            >
              🛒 Cart
              {totalItems > 0 && (
                <span className="cart-count-badge">{totalItems}</span>
              )}
            </button>
          </nav>
        </div>

        {/* MOBILE LOCATION BAR */}
        <div className="fk-mobile-location-bar">
          <button
            className="fk-location"
            type="button"
            onClick={() => navigate('/select-address')}
          >
            📍 Deliver to:{' '}
            {address
              ? `${address.name}, ${address.city} - ${address.pincode}`
              : 'your location'}
          </button>
        </div>

        {/* MOBILE ACTIONS */}
        <div className="fk-mobile-actions">
          {!isCart ? (
            <button type="button" onClick={handleMobileLogin}>
              <span>👤</span>{' '}
              <span>{user ? user.name : 'Login'}</span>
            </button>
          ) : (
            <button type="button" onClick={() => navigate('/')}>
              <span>🏠</span>{' '}
              <span>Home</span>
            </button>
          )}

          <button type="button" onClick={() => navigate('/wishlist')}>
            <span>♡</span>{' '}
            <span>Wishlist</span>
          </button>

          <button type="button" onClick={() => navigate('/cart')}>
            <span>🛒</span>{' '}
            <span>Cart</span>
            {totalItems > 0 && (
              <span className="cart-count-badge">{totalItems}</span>
            )}
          </button>
        </div>
      </div>

      {/* CATEGORY BAR */}
      <div className="fk-category-bar">
        <div className="container">
          <div className="fk-category-row fk-category-row--centered">
            <button className="fk-category" onClick={() => navigate('/products?category=Mobiles')}>
              <span className="fk-category-icon">📱</span>
              <span>Mobiles</span>
            </button>

            <button className="fk-category fk-category--all" onClick={() => navigate('/products')}>
              <span className="fk-category-icon">⚡</span>
              <span>All</span>
            </button>

            <button className="fk-category" onClick={() => navigate('/products?category=Electronics')}>
              <span className="fk-category-icon">💻</span>
              <span>Electronics</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}