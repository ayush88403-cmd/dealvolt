export default function PriceDisplay({ price, originalPrice, discount }) {
  const format = (value) => {
    if (!value && value !== 0) return null
    if (typeof value === 'string' && value.includes('₹')) return value
    return `₹${Number(value).toLocaleString('en-IN')}`
  }

  const is99 = Number(discount) >= 99

  return (
    <div className="price-block">
      <div className="selling-price">{format(price)}</div>
      <div className="original-price-row">
        {originalPrice && (
          <span className="original-price">{format(originalPrice)}</span>
        )}
        {discount ? (
          <span className={`discount-badge${is99 ? ' discount-badge--fire' : ''}`}>
            {discount}% OFF
          </span>
        ) : null}
      </div>
    </div>
  )
}
