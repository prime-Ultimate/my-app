import express, { Request, Response } from 'express'
import dotenv from 'dotenv'
import mongoose from 'mongoose'
import cors from 'cors'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { User } from './models/User'

dotenv.config()

const app = express()
app.use(cors())
app.use(express.json())

const PORT = process.env.PORT || 4000
const mongo = process.env.MONGO_URI || 'mongodb://localhost:27017/parkswaste'

async function main() {
  try {
    await mongoose.connect(mongo)
    console.log('Connected to MongoDB')
  } catch (err) {
    console.error('Failed to connect to MongoDB:', err)
    // do not exit here; errors will surface in route handlers but log is helpful
  }

  mongoose.connection.on('error', (e: any) => console.error('MongoDB connection error:', e))
  mongoose.connection.on('disconnected', () => console.warn('MongoDB disconnected'))

  app.post('/api/auth/register', async (req: Request, res: Response) => {
    const { email, password, firstName, lastName, dob, phone, location, countryCode } = req.body
    if (!email || !password) return res.status(400).json({ message: 'Missing email or password' })
    try {
      console.log('Register attempt:', { email, firstName, lastName, dob, phone, location, countryCode })
      const existing = await User.findOne({ email })
      if (existing) return res.status(409).json({ message: 'User already exists' })
      const hash = await bcrypt.hash(password, 10)
      // normalize phone to E.164-ish: remove non-digits, remove leading 0, prepend countryCode if present
      let normalizedPhone: string | undefined = undefined
      if (phone) {
        const digits = phone.replace(/[^0-9]/g, '')
        const stripped = digits.replace(/^0+/, '')
        if (countryCode) {
          normalizedPhone = `${countryCode}${stripped}`
        } else {
          normalizedPhone = stripped
        }
      }
      const user = new User({
        email,
        passwordHash: hash,
        firstName,
        lastName,
        dob,
        phone: normalizedPhone,
        location,
        countryCode,
      })
      await user.save()
      // issue JWT
      const secret = process.env.JWT_SECRET || 'dev-secret'
      const token = jwt.sign({ sub: user._id, email: user.email }, secret, { expiresIn: '7d' })
      return res.status(201).json({ message: 'User created', token, user: { id: user._id, email: user.email, firstName: user.firstName } })
    } catch (err) {
      console.error(err)
      return res.status(500).json({ message: 'Server error' })
    }
  })

  app.post('/api/auth/login', async (req: Request, res: Response) => {
    const { email, password } = req.body
    if (!email || !password) return res.status(400).json({ message: 'Missing email or password' })
    try {
      const user = await User.findOne({ email })
      if (!user) return res.status(401).json({ message: 'Invalid credentials' })
      const ok = await bcrypt.compare(password, user.passwordHash)
      if (!ok) return res.status(401).json({ message: 'Invalid credentials' })
  // issue JWT
  const secret = process.env.JWT_SECRET || 'dev-secret'
  const token = jwt.sign({ sub: user._id, email: user.email }, secret, { expiresIn: '7d' })
  return res.json({ message: 'ok', token, user: { id: user._id, email: user.email, firstName: user.firstName } })
    } catch (err) {
      console.error(err)
      return res.status(500).json({ message: 'Server error' })
    }
  })

  // lightweight health endpoint for the frontend / ops to check service & DB
  app.get('/api/health', (_req: Request, res: Response) => {
    const state = mongoose.connection.readyState // 0 = disconnected, 1 = connected
    return res.json({ ok: true, mongoState: state })
  })

  app.listen(PORT, () => console.log('Server running on', PORT))
}

main().catch((err) => console.error(err))
