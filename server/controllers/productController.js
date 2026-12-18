import { findProductById, findProducts } from '../database/productRepository.js'

const asPositiveInteger = (value, fallback, maximum) => {
  const number = Number.parseInt(value, 10)
  return Number.isFinite(number) && number > 0 ? Math.min(number, maximum) : fallback
}

const toPublicProduct = (product) => {
  const publicProduct = { ...product }
  delete publicProduct.imageSource
  return publicProduct
}

export function listProducts(request, response) {
  const search = String(request.query.search || '').trim().toLowerCase()
  const category = String(request.query.category || '').trim().toLowerCase()
  const brand = String(request.query.brand || '').trim().toLowerCase()
  const sort = String(request.query.sort || 'relevance')
  const page = asPositiveInteger(request.query.page, 1, 10000)
  const limit = asPositiveInteger(request.query.limit, 24, 100)

  const { data: products, total } = findProducts({ search, category, brand, sort, page, limit })
  const data = products.map(toPublicProduct)

  response.json({ data, meta: { page, limit, total, totalPages: Math.ceil(total / limit) } })
}

export function getProductById(request, response) {
  const product = findProductById(request.params.productId)

  if (!product) {
    response.status(404).json({ error: { code: 'PRODUCT_NOT_FOUND', message: 'Product not found.' } })
    return
  }

  response.json({ data: toPublicProduct(product) })
}
