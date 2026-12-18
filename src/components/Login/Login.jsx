import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useCart } from '../../context/CartContext'

export default function Login() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const { saveUser, resetSession } = useCart()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  // Determine where to redirect after login or skip
  const redirectTo = searchParams.get('redirect') || '/'

  const handleLogin = (e) => {
    e.preventDefault()

    if (!email || !password) {
      setError('Please fill in both email and password.')
      return
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }

    setError('')
    // Simulate successful login
    saveUser({ name: email.split('@')[0], email })
    navigate(redirectTo)
  }

  const handleSkip = () => {
    navigate(redirectTo)
  }

  return (
    <section className="section-block login-section">
      <div className="container" style={{ maxWidth: 460, marginTop: 40, marginBottom: 60 }}>
        <div className="panel" style={{ padding: 32, borderRadius: 12 }}>
          <div style={{ textAlign: 'center', marginBottom: 24 }}>
            <img
              src="/dealvolt-icon.svg"
              alt="DealVolt"
              style={{
                width: 56,
                height: 56,
                borderRadius: '50%',
                objectFit: 'contain',
                margin: '0 auto 10px',
                display: 'block'
              }}
            />
            <h2 style={{ fontWeight: 800, marginTop: 4, fontSize: '1.6rem' }}>Welcome to DealVolt</h2>
            <p style={{ color: 'var(--dv-text-muted)', fontSize: '0.85rem', marginTop: 4 }}>
              Sign in to track orders, save wishlist, and enjoy faster checkouts!
            </p>
          </div>

          {error && (
            <div
              className="error-message"
              style={{
                background: '#ffebee',
                color: '#c62828',
                padding: '10px 14px',
                borderRadius: 4,
                marginBottom: 16,
                fontSize: '0.84rem',
                fontWeight: 600,
              }}
            >
              ⚠️ {error}
            </div>
          )}

          <form onSubmit={handleLogin} style={{ display: 'grid', gap: 16 }}>
            <div>
              <label className="form-label" htmlFor="email">Email or Username</label>
              <input
                id="email"
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. john@example.com"
                className="form-input"
                style={{ width: '100%' }}
              />
            </div>

            <div>
              <label className="form-label" htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••"
                className="form-input"
                style={{ width: '100%' }}
              />
            </div>

            <button
              type="submit"
              className="primary-button"
              style={{
                width: '100%',
                padding: '12px',
                fontSize: '0.95rem',
                fontWeight: 800,
                marginTop: 8,
              }}
            >
              Sign In
            </button>

            <div style={{ display: 'flex', alignItems: 'center', margin: '8px 0' }}>
              <div style={{ flex: 1, height: '1px', background: 'var(--dv-border-soft)' }} />
              <span style={{ padding: '0 12px', fontSize: '0.78rem', color: 'var(--dv-text-muted)', fontWeight: 600 }}>OR</span>
              <div style={{ flex: 1, height: '1px', background: 'var(--dv-border-soft)' }} />
            </div>

            <button
              type="button"
              className="secondary-button"
              style={{
                width: '100%',
                padding: '12px',
                fontSize: '0.95rem',
                fontWeight: 700,
                borderColor: 'var(--dv-primary)',
                color: 'var(--dv-primary)',
              }}
              onClick={handleSkip}
            >
              Skip Login & Continue
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
