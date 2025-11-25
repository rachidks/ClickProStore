import express from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import User from '../models/User.js'

const router = express.Router()

router.post('/login', async (req, res) => {
  const email = (req.body.email || '').toLowerCase().trim()
  const password = (req.body.password || '')
  const u = await User.findOne({ email })
  if (!u) return res.status(401).json({ message: 'Invalid credentials' })
  const ok = await bcrypt.compare(password, u.passwordHash)
  if (!ok) return res.status(401).json({ message: 'Invalid credentials' })
  const token = jwt.sign({ id: u._id, role: u.role }, process.env.JWT_SECRET || 'clickprosecret', { expiresIn: '7d' })
  res.json({ token })
})

export default router