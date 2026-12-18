import catalogProducts from '../../src/data/catalog.js'
import { database } from './connection.js'
database.exec(`
  CREATE TABLE IF NOT EXISTS products (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    brand TEXT NOT NULL,
    category TEXT NOT NULL,
    price INTEGER NOT NULL,
    rating REAL NOT NULL,
    discount_percentage INTEGER NOT NULL,
    payload TEXT NOT NULL,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );
  CREATE INDEX IF NOT EXISTS products_category_idx ON products(category);
  CREATE INDEX IF NOT EXISTS products_brand_idx ON products(brand);
`)

const productCount = database.prepare('SELECT COUNT(*) AS count FROM products').get().count

if (productCount === 0) {
  const insertProduct = database.prepare(`
    INSERT INTO products (
      id, name, brand, category, price, rating, discount_percentage, payload, created_at, updated_at
    ) VALUES (
      @id, @name, @brand, @category, @price, @rating, @discountPercentage, @payload, @createdAt, @updatedAt
    )
  `)

  const seedProducts = database.transaction((items) => {
    for (const product of items) insertProduct.run({ ...product, payload: JSON.stringify(product) })
  })

  seedProducts(catalogProducts)
}

const sortClauses = {
  relevance: 'name COLLATE NOCASE ASC',
  'price-asc': 'price ASC',
  'price-desc': 'price DESC',
  'rating-desc': 'rating DESC',
  'discount-desc': 'discount_percentage DESC',
}

function buildFilters({ search, category, brand }) {
  const filters = []
  const parameters = {}

  if (search) {
    filters.push('(name LIKE @search OR brand LIKE @search OR category LIKE @search)')
    parameters.search = `%${search}%`
  }
  if (category) {
    filters.push('category = @category COLLATE NOCASE')
    parameters.category = category
  }
  if (brand) {
    filters.push('brand = @brand COLLATE NOCASE')
    parameters.brand = brand
  }

  return { clause: filters.length ? `WHERE ${filters.join(' AND ')}` : '', parameters }
}

export function findProducts({ search = '', category = '', brand = '', sort = 'relevance', page = 1, limit = 24 }) {
  const filters = buildFilters({ search, category, brand })
  const orderBy = sortClauses[sort] || sortClauses.relevance
  const offset = (page - 1) * limit
  const total = database.prepare(`SELECT COUNT(*) AS count FROM products ${filters.clause}`).get(filters.parameters).count
  const rows = database.prepare(`SELECT payload FROM products ${filters.clause} ORDER BY ${orderBy} LIMIT @limit OFFSET @offset`)
    .all({ ...filters.parameters, limit, offset })

  return { data: rows.map((row) => JSON.parse(row.payload)), total }
}

export function findProductById(productId) {
  const row = database.prepare('SELECT payload FROM products WHERE id = ?').get(productId)
  return row ? JSON.parse(row.payload) : null
}
