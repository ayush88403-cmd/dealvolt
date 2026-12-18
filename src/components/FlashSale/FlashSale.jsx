import CountdownTimer from '../CountdownTimer'
import ProductGrid from '../ProductGrid/ProductGrid'
import { products } from '../../data/products'

export default function FlashSale() {
  return (
    <section className="section-block flash-sale-section">
      <div className="container">
        <div className="flash-sale-header">
          <div>
            <p className="eyebrow accent">⚡ FLASH SALE</p>
            <h2>Ends In:</h2>
          </div>
          <div className="countdown-box">
            <CountdownTimer />
          </div>
        </div>

        <ProductGrid products={products.slice(0, 4)} />
      </div>
    </section>
  )
}
