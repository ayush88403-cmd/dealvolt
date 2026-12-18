import jwt from 'jsonwebtoken'
import { env } from '../config/env.js'

export function requireAuth(request, response, next) {
  const [scheme, token] = String(request.headers.authorization || '').split(' ')
  if (scheme !== 'Bearer' || !token) return response.status(401).json({ error: { code: 'UNAUTHENTICATED', message: 'Authentication is required.' } })

  try {
    const claims = jwt.verify(token, env.jwtSecret)
    request.auth = { userId: claims.sub, role: claims.role }
    return next()
  } catch {
    return response.status(401).json({ error: { code: 'INVALID_TOKEN', message: 'Authentication token is invalid or expired.' } })
  }
}
