const apiBaseUrl = (import.meta.env.VITE_API_URL || 'http://localhost:4000/api/v1').replace(/\/$/, '')

export async function fetchProducts() {
  const response = await fetch(`${apiBaseUrl}/products`)

  if (!response.ok) {
    throw new Error(`Unable to load products (${response.status}).`)
  }

  const payload = await response.json()
  return payload.data
}
