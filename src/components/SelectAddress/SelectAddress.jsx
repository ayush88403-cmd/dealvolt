import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../../context/CartContext'

const INDIAN_STATES = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  "Andaman and Nicobar Islands",
  "Chandigarh",
  "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi",
  "Jammu and Kashmir",
  "Ladakh",
  "Lakshadweep",
  "Puducherry"
]

export default function SelectAddress() {
  const navigate = useNavigate()
  const { address, saveAddress } = useCart()

  const [formData, setFormData] = useState({
    name: address?.name || '',
    phone: address?.phone || '',
    pincode: address?.pincode || '',
    flat: address?.flat || '',
    street: address?.street || '',
    landmark: address?.landmark || '',
    city: address?.city || '',
    state: address?.state || '',
  })

  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    // Validation
    if (
      !formData.name ||
      !formData.phone ||
      !formData.pincode ||
      !formData.flat ||
      !formData.street ||
      !formData.city ||
      !formData.state
    ) {
      setError('Please fill in all mandatory fields.')
      return
    }

    if (!/^\d{6}$/.test(formData.pincode)) {
      setError('Please enter a valid 6-digit Pincode.')
      return
    }

    if (!/^\d{10}$/.test(formData.phone)) {
      setError('Please enter a valid 10-digit mobile number.')
      return
    }

    setError('')
    saveAddress(formData)
    setSuccess(true)

    setTimeout(() => {
      // Go back to the page the user came from, or home
      navigate(-1)
    }, 1200)
  }

  return (
    <section className="section-block address-section">
      <div className="container" style={{ maxWidth: 640 }}>
        <div className="breadcrumbs" style={{ marginBottom: 12 }}>
          Home <span>›</span> Delivery Address
        </div>

        <div className="panel" style={{ padding: 24 }}>
          <h2 style={{ marginBottom: 8, fontWeight: 800 }}>Delivery Details</h2>
          <p style={{ color: 'var(--dv-text-muted)', fontSize: '0.88rem', marginBottom: 20 }}>
            Enter your shipping location to view accurate delivery times and options.
          </p>

          {error && (
            <div
              className="error-message"
              style={{
                background: '#ffebee',
                color: '#c62828',
                padding: '10px 14px',
                borderRadius: 4,
                marginBottom: 16,
                fontSize: '0.88rem',
                fontWeight: 600,
              }}
            >
              ⚠️ {error}
            </div>
          )}

          {success && (
            <div
              className="success-message"
              style={{
                background: '#e8f5e9',
                color: 'var(--dv-success)',
                padding: '10px 14px',
                borderRadius: 4,
                marginBottom: 16,
                fontSize: '0.88rem',
                fontWeight: 600,
              }}
            >
              ✓ Address updated successfully! Returning...
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 16 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div>
                <label className="form-label" htmlFor="name">Full Name *</label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. John Doe"
                  className="form-input"
                  style={{ width: '100%' }}
                />
              </div>

              <div>
                <label className="form-label" htmlFor="phone">Mobile Number *</label>
                <input
                  id="phone"
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="10-digit number"
                  maxLength={10}
                  className="form-input"
                  style={{ width: '100%' }}
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div>
                <label className="form-label" htmlFor="pincode">Pincode *</label>
                <input
                  id="pincode"
                  type="text"
                  name="pincode"
                  value={formData.pincode}
                  onChange={handleChange}
                  placeholder="6-digit pincode"
                  maxLength={6}
                  className="form-input"
                  style={{ width: '100%' }}
                />
              </div>

              <div />
            </div>

            <div>
              <label className="form-label" htmlFor="flat">Flat, House no., Building, Apartment *</label>
              <input
                id="flat"
                type="text"
                name="flat"
                value={formData.flat}
                onChange={handleChange}
                placeholder="Flat / House no. / Apartment"
                className="form-input"
                style={{ width: '100%' }}
              />
            </div>

            <div>
              <label className="form-label" htmlFor="street">Area, Street, Sector, Village *</label>
              <input
                id="street"
                type="text"
                name="street"
                value={formData.street}
                onChange={handleChange}
                placeholder="Area / Street / Sector"
                className="form-input"
                style={{ width: '100%' }}
              />
            </div>

            <div>
              <label className="form-label" htmlFor="landmark">Landmark (Optional)</label>
              <input
                id="landmark"
                type="text"
                name="landmark"
                value={formData.landmark}
                onChange={handleChange}
                placeholder="e.g. Near Apollo Hospital"
                className="form-input"
                style={{ width: '100%' }}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div>
                <label className="form-label" htmlFor="city">Town/City *</label>
                <input
                  id="city"
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="City"
                  className="form-input"
                  style={{ width: '100%' }}
                />
              </div>

              <div>
                <label className="form-label" htmlFor="state">State *</label>
                <select
                  id="state"
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  className="form-input"
                  style={{ width: '100%', height: '42px', cursor: 'pointer' }}
                >
                  <option value="" disabled>Select State</option>
                  {INDIAN_STATES.map((st) => (
                    <option key={st} value={st}>{st}</option>
                  ))}
                </select>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 12, marginTop: 10 }}>
              <button type="submit" className="primary-button" style={{ flex: 1 }}>
                Save Delivery Location
              </button>

              <button
                type="button"
                className="secondary-button"
                onClick={() => navigate(-1)}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
