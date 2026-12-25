import { fileURLToPath } from 'node:url'
import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import rateLimit from 'express-rate-limit'
import mongoose from 'mongoose'
import ContactMessage from './models/ContactMessage.js'

const app = express()
const port = Number(process.env.PORT || 5001)
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      baseUri: ["'self'"],
      connectSrc: ["'self'"],
      fontSrc: ["'self'", 'https://fonts.gstatic.com'],
      formAction: ["'self'", 'mailto:'],
      frameAncestors: ["'self'"],
      imgSrc: ["'self'", 'data:', 'https://ghchart.rshah.org'],
      objectSrc: ["'none'"],
      scriptSrc: ["'self'"],
      scriptSrcAttr: ["'none'"],
      styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
    },
  },
}))
app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173' }))
app.use(express.json({ limit: '10kb' }))
app.use('/api/contact', rateLimit({ windowMs: 15 * 60 * 1000, limit: 5, standardHeaders: 'draft-8', legacyHeaders: false }))

app.get('/api/health', (_req, res) => res.json({ status: 'ok', database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected' }))

app.post('/api/contact', async (req, res) => {
  const { name, email, message } = req.body || {}
  if (![name, email, message].every((value) => typeof value === 'string' && value.trim())) {
    return res.status(400).json({ error: 'Name, email, and message are required.' })
  }
  if (name.trim().length > 80 || email.trim().length > 254 || message.trim().length > 3000 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    return res.status(400).json({ error: 'Please check the submitted details.' })
  }
  if (mongoose.connection.readyState !== 1) return res.status(503).json({ error: 'Contact storage is not configured yet.' })
  try {
    await ContactMessage.create({ name, email, message })
    return res.status(201).json({ message: 'Thanks, your message has been received.' })
  } catch (error) {
    console.error('Contact submission failed:', error.message)
    return res.status(500).json({ error: 'Could not save your message. Please try again.' })
  }
})

app.use((error, _req, res, _next) => {
  console.error(error.message)
  res.status(500).json({ error: 'Something went wrong.' })
})

const dist = fileURLToPath(new URL('../../client/dist/', import.meta.url))
const indexFile = fileURLToPath(new URL('../../client/dist/index.html', import.meta.url))
app.use(express.static(dist))
// Express must return the Vite entry point for client-side project routes on
// a first request or refresh. Keep this allowlist explicit so unknown /api
// endpoints and unrelated paths do not receive the SPA document.
app.get(['/', '/project/:projectId', '/projects/:projectId'], (_req, res, next) => {
  res.sendFile(indexFile, (error) => {
    if (error) next(error)
  })
})

app.listen(port, () => console.log(`Portfolio API listening on http://localhost:${port}`))

if (process.env.MONGODB_URI) {
  mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('MongoDB connected'))
    .catch((error) => console.error('MongoDB connection failed:', error.message))
} else {
  console.warn('MONGODB_URI is missing. Health checks work; contact messages cannot be stored.')
}
