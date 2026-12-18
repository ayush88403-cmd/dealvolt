import { randomUUID } from 'node:crypto'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { env } from '../config/env.js'
import { createUser, findUserByEmail, findUserById } from '../database/userRepository.js'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function credentialsFrom(request) {
  const name = String(request.body?.name || '').trim()
  const email = String(request.body?.email || '').trim().toLowerCase()
  const password = String(request.body?.password || '')
  return { name, email, password }
}

function validateCredentials({ name, email, password }, requiresName) {
  if (requiresName && (name.length < 2 || name.length > 80)) return 'Name must be between 2 and 80 characters.'
  if (!emailPattern.test(email)) return 'Enter a valid email address.'
  if (password.length < 8 || password.length > 128) return 'Password must be between 8 and 128 characters.'
  return null
}

function issueToken(user) {
  return jwt.sign({ sub: user.id, email: user.email, role: user.role }, env.jwtSecret, { expiresIn: '7d' })
}

export async function register(request, response) {
  const credentials = credentialsFrom(request)
  const validationError = validateCredentials(credentials, true)

  if (validationError) return response.status(422).json({ error: { code: 'VALIDATION_ERROR', message: validationError } })
  if (findUserByEmail(credentials.email)) return response.status(409).json({ error: { code: 'EMAIL_IN_USE', message: 'An account already exists for this email.' } })

  const passwordHash = await bcrypt.hash(credentials.password, 12)
  const user = createUser({ id: randomUUID(), name: credentials.name, email: credentials.email, passwordHash })
  return response.status(201).json({ data: { user, accessToken: issueToken(user) } })
}

export async function login(request, response) {
  const credentials = credentialsFrom(request)
  const validationError = validateCredentials(credentials, false)
  if (validationError) return response.status(422).json({ error: { code: 'VALIDATION_ERROR', message: validationError } })

  const storedUser = findUserByEmail(credentials.email)
  const passwordMatches = storedUser && await bcrypt.compare(credentials.password, storedUser.password_hash)
  if (!passwordMatches) return response.status(401).json({ error: { code: 'INVALID_CREDENTIALS', message: 'Email or password is incorrect.' } })

  const user = findUserById(storedUser.id)
  return response.json({ data: { user, accessToken: issueToken(user) } })
}

export function currentUser(request, response) {
  const user = findUserById(request.auth.userId)
  if (!user) return response.status(401).json({ error: { code: 'UNAUTHENTICATED', message: 'Authentication is required.' } })
  return response.json({ data: { user } })
}
