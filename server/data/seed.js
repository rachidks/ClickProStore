import mongoose from 'mongoose'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import Product from '../src/models/Product.js'
import User from '../src/models/User.js'
import bcrypt from 'bcryptjs'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/clickprostore'

async function run() {
  await mongoose.connect(MONGO_URI)
  const dataPath = path.join(__dirname, 'products.json')
  const json = JSON.parse(fs.readFileSync(dataPath, 'utf-8'))
  await Product.deleteMany({})
  await Product.insertMany(json)
  const adminEmail = 'admin@clickpro.store'
  const hash = await bcrypt.hash('admin123', 10)
  const exists = await User.findOne({ email: adminEmail })
  if (!exists) {
    await User.create({ name: 'Admin', email: adminEmail, passwordHash: hash, role: 'admin' })
  } else {
    exists.passwordHash = hash
    exists.role = 'admin'
    await exists.save()
  }
  console.log('Seeded products and admin user')
  process.exit(0)
}

run()