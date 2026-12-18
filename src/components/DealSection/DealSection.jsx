import ProductGrid from '../ProductGrid/ProductGrid'
import { deals } from '../../data/products'

export default function DealSection() {
  return (
    <section className="section-block deal-section">
      <div className="container">
        <div className="section-heading">
          <div>
            <p className="eyebrow accent">🔥 MEGA DEALS</p>
            <h2>Premium electronics. Absolutely crazy prices.</h2>
          </div>
          <button type="button" className="text-link">View all deals</button>
        </div>

        <ProductGrid products={deals} />
      </div>
    </section>
  )
}
