import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../../context/CartContext'

export default function Orders() {
  const navigate = useNavigate()
  const { ordersList } = useCart()
  const [selectedInvoice, setSelectedInvoice] = useState(null)

  const handlePrint = () => {
    window.print()
  }

  return (
    <section className="section-block orders-section">
      <div className="container" style={{ maxWidth: 800 }}>
        <h2 style={{ marginBottom: 8, fontWeight: 800 }}>My Orders</h2>
        <p style={{ color: 'var(--dv-text-muted)', fontSize: '0.88rem', marginBottom: 24 }}>
          View status and download legitimate tax bills for your recent purchases.
        </p>

        {ordersList.length === 0 ? (
          <div className="panel" style={{ padding: 40, textAlign: 'center' }}>
            <div style={{ fontSize: '3rem', marginBottom: 12 }}>📦</div>
            <h3 style={{ margin: 0, fontWeight: 700 }}>No orders placed yet</h3>
            <p style={{ color: 'var(--dv-text-muted)', fontSize: '0.88rem', marginTop: 6 }}>
              You haven't ordered anything yet. Browse our flagships at 99% off!
            </p>
            <button
              type="button"
              className="primary-button"
              style={{ marginTop: 16 }}
              onClick={() => navigate('/')}
            >
              Start Shopping
            </button>
          </div>
        ) : (
          <div className="orders-list" style={{ display: 'grid', gap: 20 }}>
            {ordersList.map((order) => (
              <div
                key={order.id}
                className="panel order-card"
                style={{
                  padding: 24,
                  background: '#fff',
                  border: '1px solid var(--dv-border)',
                }}
              >
                <div
                  className="order-header"
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    borderBottom: '1px solid var(--dv-border-soft)',
                    paddingBottom: 12,
                    marginBottom: 16,
                  }}
                >
                  <div>
                    <strong style={{ fontSize: '1rem', color: 'var(--dv-primary)' }}>{order.id}</strong>
                    <p style={{ margin: '4px 0 0', fontSize: '0.78rem', color: 'var(--dv-text-muted)' }}>
                      Ordered on: {order.date}
                    </p>
                  </div>
                  <span
                    style={{
                      background: '#e8f5e9',
                      color: 'var(--dv-success)',
                      padding: '4px 8px',
                      borderRadius: 4,
                      fontWeight: 800,
                      fontSize: '0.7rem',
                      textTransform: 'uppercase',
                    }}
                  >
                    {order.status}
                  </span>
                </div>

                <div
                  className="order-meta"
                  style={{
                    fontSize: '0.88rem',
                    color: 'var(--dv-text)',
                    marginBottom: 16,
                  }}
                >
                  <p style={{ margin: '0 0 6px' }}>
                    <strong>Items:</strong> {order.items.map((i) => `${i.name} (x${i.quantity})`).join(', ')}
                  </p>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--dv-text-muted)' }}>
                    <strong>Transaction ID:</strong> {order.txnId} · {order.payment}
                  </p>
                </div>

                <div
                  className="order-footer"
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    borderTop: '1px solid var(--dv-border-soft)',
                    paddingTop: 12,
                  }}
                >
                  <div>
                    <span style={{ fontSize: '0.8rem', color: 'var(--dv-text-muted)' }}>Total paid: </span>
                    <strong style={{ fontSize: '1.1rem' }}>₹{order.subtotal.toLocaleString('en-IN')}</strong>
                  </div>
                  <button
                    type="button"
                    className="secondary-button"
                    style={{ padding: '6px 14px', fontSize: '0.85rem' }}
                    onClick={() => setSelectedInvoice(order)}
                  >
                    View Legit Bill
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* DEREGISTER PRINT MEDIA / LEGIT BILL OVERLAY */}
      {selectedInvoice && (
        <div
          className="invoice-overlay"
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(15, 23, 42, 0.6)',
            backdropFilter: 'blur(3px)',
            display: 'grid',
            placeItems: 'center',
            zIndex: 10000,
            padding: 20,
            overflowY: 'auto',
          }}
        >
          <div
            className="invoice-modal-content print-invoice"
            style={{
              background: '#fff',
              maxWidth: 720,
              width: '100%',
              padding: 40,
              borderRadius: 8,
              boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)',
              position: 'relative',
            }}
          >
            {/* Modal Actions (Hidden in Print) */}
            <div
              className="no-print"
              style={{
                display: 'flex',
                justifyContent: 'flex-end',
                gap: 12,
                marginBottom: 20,
                borderBottom: '1px solid var(--dv-border-soft)',
                paddingBottom: 12,
              }}
            >
              <button
                type="button"
                className="primary-button"
                style={{ padding: '8px 16px', background: '#388e3c' }}
                onClick={handlePrint}
              >
                🖨 Print / Save PDF
              </button>

              <button
                type="button"
                className="secondary-button"
                style={{ padding: '8px 16px' }}
                onClick={() => setSelectedInvoice(null)}
              >
                Close
              </button>
            </div>

            {/* BILL DETAILS FOR PRINTING */}
            <div id="print-area">
              {/* Invoice Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '2px solid #222', paddingBottom: 16 }}>
                <div>
                  <h1 style={{ margin: 0, fontSize: '1.8rem', fontWeight: 900, color: '#1d5ec4' }}>TAX INVOICE</h1>
                  <p style={{ margin: '4px 0 0', fontSize: '0.8rem', color: '#555' }}>
                    DealVolt Technologies Private Limited
                  </p>
                  <p style={{ margin: 0, fontSize: '0.75rem', color: '#777' }}>
                    Building 4, Cyber City, Sector 25, Gurugram, HR - 122002
                  </p>
                  <p style={{ margin: 0, fontSize: '0.75rem', color: '#777' }}>
                    GSTIN: 06AAECD1234F1Z8 (Dummy)
                  </p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <h2 style={{ margin: 0, fontSize: '1.4rem', fontWeight: 800 }}>⚡ DealVolt</h2>
                  <p style={{ margin: '8px 0 0', fontSize: '0.82rem' }}>
                    <strong>Invoice No:</strong> {selectedInvoice.txnId}
                  </p>
                  <p style={{ margin: 0, fontSize: '0.82rem' }}>
                    <strong>Date:</strong> {selectedInvoice.date}
                  </p>
                </div>
              </div>

              {/* Addresses section */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, padding: '16px 0', borderBottom: '1px solid #ddd' }}>
                <div>
                  <h4 style={{ margin: '0 0 6px', fontSize: '0.85rem', color: '#555', textTransform: 'uppercase' }}>
                    Sold By:
                  </h4>
                  <strong>DealVolt Store (VPO Gurugram)</strong>
                  <p style={{ margin: '4px 0 0', fontSize: '0.8rem', color: '#555', lineHeight: 1.4 }}>
                    Warehouse D-32, Industrial Area Phase 2,<br />
                    Gurugram, Haryana - 122015
                  </p>
                </div>
                <div>
                  <h4 style={{ margin: '0 0 6px', fontSize: '0.85rem', color: '#555', textTransform: 'uppercase' }}>
                    Shipping Address:
                  </h4>
                  <strong>{selectedInvoice.address.name}</strong>
                  <p style={{ margin: '4px 0 0', fontSize: '0.8rem', color: '#555', lineHeight: 1.4 }}>
                    {selectedInvoice.address.flat}, {selectedInvoice.address.street}<br />
                    {selectedInvoice.address.city}, {selectedInvoice.address.state} - {selectedInvoice.address.pincode}<br />
                    Phone: {selectedInvoice.address.phone}
                  </p>
                </div>
              </div>

              {/* Items Table */}
              <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: 20 }}>
                <thead>
                  <tr style={{ background: '#f1f5f9', borderBottom: '2px solid #ddd' }}>
                    <th style={{ padding: 10, textAlign: 'left', fontSize: '0.8rem' }}>#</th>
                    <th style={{ padding: 10, textAlign: 'left', fontSize: '0.8rem' }}>Description</th>
                    <th style={{ padding: 10, textAlign: 'right', fontSize: '0.8rem' }}>Original (MRP)</th>
                    <th style={{ padding: 10, textAlign: 'right', fontSize: '0.8rem' }}>Promo Disc (99%)</th>
                    <th style={{ padding: 10, textAlign: 'right', fontSize: '0.8rem' }}>Qty</th>
                    <th style={{ padding: 10, textAlign: 'right', fontSize: '0.8rem' }}>Net Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {selectedInvoice.items.map((item, index) => {
                    const originalPrice = item.originalPrice ?? item.mrp ?? item.price
                    return (
                      <tr key={item.id} style={{ borderBottom: '1px solid #eee' }}>
                        <td style={{ padding: 10, fontSize: '0.8rem' }}>{index + 1}</td>
                        <td style={{ padding: 10, fontSize: '0.8rem' }}>
                          <strong>{item.name}</strong>
                          <span style={{ display: 'block', fontSize: '0.72rem', color: '#777' }}>Brand: {item.brand}</span>
                        </td>
                        <td style={{ padding: 10, textAlign: 'right', fontSize: '0.8rem' }}>
                          ₹{originalPrice.toLocaleString('en-IN')}
                        </td>
                        <td style={{ padding: 10, textAlign: 'right', fontSize: '0.8rem', color: '#388e3c' }}>
                          -₹{(originalPrice - item.price).toLocaleString('en-IN')}
                        </td>
                        <td style={{ padding: 10, textAlign: 'right', fontSize: '0.8rem' }}>{item.quantity}</td>
                        <td style={{ padding: 10, textAlign: 'right', fontSize: '0.8rem', fontWeight: 600 }}>
                          ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>

              {/* Tax & Summary Breakup */}
              <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 20 }}>
                <div style={{ width: 300, fontSize: '0.85rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0' }}>
                    <span>Gross Total MRP:</span>
                    <span>₹{selectedInvoice.originalTotal.toLocaleString('en-IN')}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0', color: '#388e3c' }}>
                    <span>Savings (99%):</span>
                    <span>−₹{selectedInvoice.savings.toLocaleString('en-IN')}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0', borderBottom: '1px solid #eee' }}>
                    <span>Delivery Charge:</span>
                    <span style={{ color: '#388e3c', fontWeight: 600 }}>Free</span>
                  </div>

                  {/* GST calculations */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', fontSize: '0.76rem', color: '#666' }}>
                    <span>IGST (Integrated 18%):</span>
                    <span>₹{Math.round(selectedInvoice.subtotal * 0.1525).toLocaleString('en-IN')}</span>
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      padding: '10px 0 0',
                      borderTop: '2px solid #222',
                      marginTop: 8,
                      fontSize: '1.1rem',
                      fontWeight: 800,
                    }}
                  >
                    <span>Net Amount Paid:</span>
                    <span style={{ color: '#1d5ec4' }}>₹{selectedInvoice.subtotal.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              </div>

              {/* Invoice Footer */}
              <div style={{ marginTop: 40, borderTop: '1px solid #ddd', paddingTop: 16, fontSize: '0.74rem', color: '#666', textAlign: 'center' }}>
                <p style={{ margin: '0 0 4px' }}>
                  <strong>Declaration:</strong> We declare that this invoice shows the actual price of the goods described and that all particulars are true and correct.
                </p>
                <p style={{ margin: 0, fontWeight: 600 }}>
                  This is a computer-generated tax invoice. No physical signature is required.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* STYLES FOR PRINTING ONLY */}
      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          #print-area, #print-area * {
            visibility: visible;
          }
          #print-area {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
          }
          .no-print {
            display: none !important;
          }
          .invoice-overlay {
            background: none !important;
            backdrop-filter: none !important;
            padding: 0 !important;
          }
          .invoice-modal-content {
            box-shadow: none !important;
            padding: 0 !important;
            border: none !important;
          }
        }
      `}</style>
    </section>
  )
}
