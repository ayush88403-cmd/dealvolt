import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../../context/CartContext'

export default function Checkout() {
  const navigate = useNavigate()
  const { items, subtotal, originalTotal, savings, address, clearCart, user, placeOrder } = useCart()

  // UPI payment gateway states
  const [showUPIModal, setShowUPIModal] = useState(false)
  const [timer, setTimer] = useState(300) // 5 minutes (300 seconds)
  const [paymentStatus, setPaymentStatus] = useState('waiting') // waiting | processing | success

  // Handle countdown timer inside UPI gateway
  useEffect(() => {
    if (!showUPIModal || paymentStatus !== 'waiting') return

    const interval = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          clearInterval(interval)
          alert('⏰ Payment window expired. Please try checkout again.')
          setShowUPIModal(false)
          return 300
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [showUPIModal, paymentStatus])

  const formatTimer = (sec) => {
    const mins = Math.floor(sec / 60)
    const secs = sec % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const handlePlaceOrder = () => {
    if (!address) {
      alert('Please add a delivery address to place your order.')
      navigate('/select-address')
      return
    }
    setTimer(300)
    setPaymentStatus('waiting')
    setShowUPIModal(true)
  }

  const handlePaymentSimulation = () => {
    setPaymentStatus('processing')
    setTimeout(() => {
      setPaymentStatus('success')
      setTimeout(() => {
        const orderId = `DV-${Date.now()}`
        const txnId = `TXN${Date.now().toString().slice(-8)}`
        const newOrder = {
          id: orderId,
          date: new Date().toLocaleDateString('en-IN', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
          }),
          status: 'ORDER PLACED',
          items: items.map((i) => ({ ...i })),
          totalItems: items.reduce((s, i) => s + i.quantity, 0),
          subtotal,
          originalTotal,
          savings,
          address: { ...address },
          payment: 'Paid via UPI Gateway (Dynamic QR)',
          txnId,
        }

        placeOrder(newOrder)
        setShowUPIModal(false)
        clearCart()
        navigate('/orders')
      }, 1500)
    }, 1500)
  }

  // Fallback if cart is empty and checkout is loaded directly
  if (items.length === 0) {
    return (
      <section className="section-block">
        <div className="container">
          <div className="empty-page">
            <div className="empty-icon">📦</div>
            <h2>No active order</h2>
            <p>Add items to your cart to check out.</p>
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

  // Dynamic UPI payment URI for QR generation
  const upiPayee = 'dealvolt@upi'
  const upiName = 'DealVolt Store'
  const upiTxnId = `TXN${Date.now()}`
  const upiUri = `upi://pay?pa=${upiPayee}&pn=${encodeURIComponent(upiName)}&am=${subtotal}&cu=INR&tr=${upiTxnId}`
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encodeURIComponent(upiUri)}`

  return (
    <section className="checkout-section">
      <div className="checkout-page">
        <div className="checkout-main">
          {/* Title Row */}
          <div className="checkout-title-row">
            <div>
              <p className="checkout-kicker">DEALVOLT CHECKOUT</p>
              <h2>Complete your order</h2>
              <p className="checkout-demo-note">
                Demo checkout UI. No real payment will be processed.
              </p>
            </div>
            <button
              type="button"
              className="secondary-button"
              onClick={() => navigate('/cart')}
            >
              Back to Cart
            </button>
          </div>

          {/* Step 1: Login */}
          <div className="checkout-step">
            <div className="step-heading">
              <span>1</span>
              <h3>Login / Account</h3>
              {user ? (
                <strong>✓ Signed in</strong>
              ) : (
                <button
                  type="button"
                  className="mini-link"
                  onClick={() => navigate('/login?redirect=/checkout')}
                >
                  Login now
                </button>
              )}
            </div>
            {user ? (
              <p style={{ fontSize: '0.88rem', color: 'var(--dv-text-muted)', marginTop: 4 }}>
                Signed in as <strong>{user.name}</strong> · {user.email}
              </p>
            ) : (
              <p style={{ fontSize: '0.88rem', color: 'var(--dv-text-muted)', marginTop: 4 }}>
                Checking out as <strong>Guest</strong>. You can login for a better experience, or continue to order.
              </p>
            )}
          </div>

          {/* Step 2: Delivery Address */}
          <div className="checkout-step">
            <div className="step-heading">
              <span>2</span>
              <h3>Delivery Address</h3>
              {address && (
                <button
                  type="button"
                  className="mini-link"
                  onClick={() => navigate('/select-address')}
                >
                  Change
                </button>
              )}
            </div>

            {address ? (
              <div className="address-box">
                <strong>{address.name}</strong>
                <p>
                  {address.flat}, {address.street}
                </p>
                <p>
                  {address.city}, {address.state} - {address.pincode}
                </p>
                <p style={{ marginTop: 4 }}>Mobile: {address.phone}</p>
                <b style={{ color: 'var(--dv-success)', fontSize: '0.86rem', display: 'block', marginTop: 6 }}>
                  ✓ This product will be delivered here to {address.name} ({address.city}) in {(() => {
                    const pin = address.pincode ? address.pincode.toString() : ''
                    const d = (pin.startsWith('1') || pin.startsWith('2')) ? 1 : (pin.startsWith('4') || pin.startsWith('5')) ? 3 : (pin.startsWith('7') || pin.startsWith('8')) ? 4 : 2
                    return `${d} ${d === 1 ? 'day' : 'days'}`
                  })()}.
                </b>
              </div>
            ) : (
              <div style={{ marginTop: 12 }}>
                <p style={{ color: '#c62828', fontSize: '0.88rem', fontWeight: 600, marginBottom: 12 }}>
                  ⚠️ No delivery address set.
                </p>
                <button
                  type="button"
                  className="primary-button"
                  onClick={() => navigate('/select-address')}
                >
                  Add Delivery Address
                </button>
              </div>
            )}
          </div>

          {/* Step 3: Order Summary */}
          <div className="checkout-step">
            <div className="step-heading">
              <span>3</span>
              <h3>Order Summary</h3>
            </div>
            <ul className="checkout-items" style={{ paddingLeft: 0, listStyle: 'none' }}>
              {items.map((item) => (
                <li
                  key={item.id}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    padding: '8px 0',
                    borderBottom: '1px solid var(--dv-border-soft)',
                    fontSize: '0.92rem',
                  }}
                >
                  <span>
                    {item.name} <strong>× {item.quantity}</strong>
                  </span>
                  <strong>₹{(item.price * item.quantity).toLocaleString('en-IN')}</strong>
                </li>
              ))}
            </ul>
          </div>

          {/* Step 4: Payment Method */}
          <div className="checkout-step">
            <div className="step-heading">
              <span>4</span>
              <h3>Payment Method</h3>
            </div>
            {!address ? (
              <div style={{ marginTop: 12, padding: '12px 14px', background: '#ffebee', borderLeft: '4px solid #c62828', borderRadius: 4 }}>
                <p style={{ fontSize: '0.84rem', color: '#c62828', fontWeight: 600, margin: 0 }}>
                  ⚠️ Please select/add a delivery address above to unlock payment options.
                </p>
              </div>
            ) : (
              <div className="payment-box" style={{ background: '#f5f7fa', padding: 16, borderRadius: 6, marginTop: 12 }}>
                <div className="payment-method" style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                  <span
                    className="payment-icon"
                    style={{
                      background: 'var(--dv-primary)',
                      color: '#fff',
                      padding: '4px 8px',
                      borderRadius: 4,
                      fontWeight: 800,
                      fontSize: '0.75rem',
                    }}
                  >
                    UPI
                  </span>
                  <div>
                    <strong style={{ fontSize: '0.92rem' }}>UPI Gateway (Dynamic QR)</strong>
                    <p style={{ fontSize: '0.78rem', color: 'var(--dv-text-muted)', margin: '2px 0 0' }}>
                      Single payment method. Pay securely using Google Pay, PhonePe, Paytm, or BHIM.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Step 5: Place Order */}
          <div className="checkout-step confirmation-step">
            <div className="step-heading">
              <span>5</span>
              <h3>Place Order</h3>
            </div>
            <p style={{ fontSize: '0.88rem', color: 'var(--dv-text-muted)', marginTop: 8 }}>
              Review the total amount and shipping details before completing your order.
            </p>
            <button
              type="button"
              className="primary-button checkout-place-button"
              style={{
                width: '100%',
                padding: '14px',
                fontSize: '1rem',
                fontWeight: 800,
                marginTop: 16,
                background: !address ? '#cccccc' : 'var(--dv-accent)',
                color: !address ? '#666666' : '#fff',
                cursor: !address ? 'not-allowed' : 'pointer',
              }}
              disabled={!address}
              onClick={handlePlaceOrder}
            >
              {!address ? 'Add Address to Continue' : `PLACE ORDER (₹${subtotal.toLocaleString('en-IN')})`}
            </button>
          </div>
        </div>

        {/* Sidebar Summary */}
        <aside className="checkout-summary">
          <div className="summary-heading">
            <h3>Price Details</h3>
            <span style={{ color: 'var(--dv-text-muted)', fontSize: '0.85rem' }}>
              {items.reduce((s, i) => s + i.quantity, 0)} items
            </span>
          </div>

          <div className="summary-row" style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0' }}>
            <span>Original Total</span>
            <span>₹{originalTotal.toLocaleString('en-IN')}</span>
          </div>

          <div className="summary-row" style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0' }}>
            <span>Discount (99%)</span>
            <span className="summary-saving" style={{ color: 'var(--dv-success)', fontWeight: 600 }}>
              −₹{savings.toLocaleString('en-IN')}
            </span>
          </div>

          <div className="summary-row" style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0' }}>
            <span>Delivery</span>
            <span className="free-text" style={{ color: 'var(--dv-success)', fontWeight: 600 }}>Free</span>
          </div>

          <div
            className="summary-row checkout-total"
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              padding: '14px 0 0',
              borderTop: '2px dashed var(--dv-border)',
              marginTop: 12,
            }}
          >
            <strong>Final amount</strong>
            <strong style={{ fontSize: '1.25rem', color: 'var(--dv-primary)' }}>
              ₹{subtotal.toLocaleString('en-IN')}
            </strong>
          </div>

          <p className="summary-disclaimer" style={{ fontSize: '0.72rem', color: 'var(--dv-text-muted)', marginTop: 20 }}>
            DealVolt demo store only. Amounts shown reflect promotional 99% off pricing.
          </p>
        </aside>
      </div>

      {/* DYNAMIC UPI DOCK / MODAL GATEWAY */}
      {showUPIModal && (
        <div
          className="upi-modal-overlay"
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(15, 23, 42, 0.65)',
            backdropFilter: 'blur(4px)',
            display: 'grid',
            placeItems: 'center',
            zIndex: 9999,
            padding: 16,
          }}
        >
          <div
            className="panel upi-modal-content"
            style={{
              background: '#fff',
              maxWidth: 420,
              width: '100%',
              padding: 28,
              borderRadius: 16,
              boxShadow: '0 20px 25px -5px rgba(0,0,0,0.15)',
              textAlign: 'center',
              display: 'grid',
              gap: 16,
            }}
          >
            <div>
              <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                <span style={{ fontSize: '1.3rem' }}>⚡</span>
                <strong style={{ fontSize: '1.2rem', color: 'var(--dv-primary)' }}>DealVolt Pay</strong>
              </div>
              <p style={{ fontSize: '0.78rem', color: 'var(--dv-text-muted)', margin: 0 }}>
                Unified Payments Interface Gateway
              </p>
            </div>

            <div style={{ background: '#f8fafc', padding: '12px 16px', borderRadius: 8, border: '1px solid #e2e8f0' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--dv-text-muted)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Amount to Pay</span>
              <h2 style={{ fontSize: '2rem', fontWeight: 800, margin: '4px 0 0', color: 'var(--dv-text)' }}>
                ₹{subtotal.toLocaleString('en-IN')}
              </h2>
            </div>

            {/* QR Code */}
            {paymentStatus === 'waiting' && (
              <div style={{ display: 'grid', placeItems: 'center', padding: 8 }}>
                <div style={{ border: '2px solid #e2e8f0', borderRadius: 12, padding: 12, background: '#fff' }}>
                  <img
                    src={qrCodeUrl}
                    alt="UPI dynamic QR code"
                    style={{ display: 'block', width: 180, height: 180 }}
                  />
                </div>
                <div style={{ marginTop: 12, fontSize: '0.8rem', color: 'var(--dv-text-muted)' }}>
                  Scan with GPay, PhonePe, Paytm, or BHIM app
                </div>
              </div>
            )}

            {paymentStatus === 'processing' && (
              <div style={{ padding: '40px 0', display: 'grid', placeItems: 'center', gap: 16 }}>
                <div
                  className="loading-spinner"
                  style={{
                    width: 48,
                    height: 48,
                    border: '4px solid #f3f3f3',
                    borderTop: '4px solid var(--dv-primary)',
                    borderRadius: '50%',
                    animation: 'spin 1s linear infinite',
                  }}
                />
                <style>{`
                  @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                  }
                `}</style>
                <strong>Verifying transaction with your bank...</strong>
              </div>
            )}

            {paymentStatus === 'success' && (
              <div style={{ padding: '40px 0', display: 'grid', placeItems: 'center', gap: 12, color: 'var(--dv-success)' }}>
                <span style={{ fontSize: '4rem' }}>✓</span>
                <strong style={{ fontSize: '1.2rem' }}>Payment Confirmed!</strong>
                <p style={{ fontSize: '0.85rem', color: 'var(--dv-text-muted)', margin: 0 }}>
                  Generating order details...
                </p>
              </div>
            )}

            {/* Status Footer */}
            {paymentStatus === 'waiting' && (
              <>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    background: '#f1f5f9',
                    padding: '8px 12px',
                    borderRadius: 6,
                    fontSize: '0.82rem',
                  }}
                >
                  <span style={{ color: 'var(--dv-text-muted)' }}>⏱ QR expires in:</span>
                  <strong style={{ fontFamily: 'monospace', fontSize: '0.9rem' }}>
                    {formatTimer(timer)}
                  </strong>
                </div>

                <div style={{ display: 'grid', gap: 8, marginTop: 4 }}>
                  <button
                    type="button"
                    className="primary-button"
                    style={{ width: '100%', padding: 12, background: 'var(--dv-success)', color: '#fff' }}
                    onClick={handlePaymentSimulation}
                  >
                    Simulate Payment Success
                  </button>

                  <button
                    type="button"
                    className="secondary-button"
                    style={{ width: '100%', padding: 12 }}
                    onClick={() => setShowUPIModal(false)}
                  >
                    Cancel Transaction
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  )
}
