export default function CategoryCard({ name, icon, count }) {
  return (
    <article className="category-card">
      <div className="category-card-icon">{icon}</div>
      <h3>{name}</h3>
      <p>{count}</p>
    </article>
  )
}
