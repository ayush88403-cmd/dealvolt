import { categories } from '../../data/products'

export default function CategoryNav() {
  return (
    <nav className="category-nav" aria-label="Product categories">
      <div className="container category-nav-inner">
        {categories.map((category) => (
          <button key={category.name} type="button" className="category-item">
            <span className="category-icon">{category.icon}</span>
            <span>{category.name}</span>
          </button>
        ))}
      </div>
    </nav>
  )
}
