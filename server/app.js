import express from 'express'
import { env } from './config/env.js'
import { errorHandler } from './middleware/errorHandler.js'
import { notFound } from './middleware/notFound.js'
import authRoutes from './routes/authRoutes.js'
import productRoutes from './routes/productRoutes.js'

const app = express()

app.disable('x-powered-by')
app.use(express.json({ limit: '1mb' }))
app.use((request, response, next) => {
  const origin = request.headers.origin
  if (origin && env.clientOrigins.includes(origin)) response.setHeader('Access-Control-Allow-Origin', origin)
  response.setHeader('Vary', 'Origin')
  response.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
  response.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization')
  if (request.method === 'OPTIONS') return response.sendStatus(204)
  next()
})

app.get('/api/v1/health', (request, response) => {
  response.json({ data: { status: 'ok', environment: env.nodeEnv } })
})
app.use('/api/v1/auth', authRoutes)
app.use('/api/v1/products', productRoutes)
app.use(notFound)
app.use(errorHandler)

export default app
