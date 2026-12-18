export default function Rating({ value, reviewsCount }) {
  return (
    <div className="rating-row" aria-label={`Rated ${value} out of 5`}>
      <span className="rating-star">★</span>
      <span>{value.toFixed(1)}</span>
      {reviewsCount ? <span className="reviews-count">({reviewsCount})</span> : null}
    </div>
  )
}
