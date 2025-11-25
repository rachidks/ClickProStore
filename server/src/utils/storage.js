import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { v4 as uuidv4 } from 'uuid'
import dotenv from 'dotenv'
import stream from 'stream'
import { promisify } from 'util'

dotenv.config()

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const productsDir = path.join(__dirname, '../../uploads/products')
const bannersDir = path.join(__dirname, '../../uploads/banners')

function ensureDir() {
  if (!fs.existsSync(productsDir)) fs.mkdirSync(productsDir, { recursive: true })
  if (!fs.existsSync(bannersDir)) fs.mkdirSync(bannersDir, { recursive: true })
}

export async function saveLocal(file) {
  ensureDir()
  const id = uuidv4()
  const ext = path.extname(file.originalname).toLowerCase() || '.jpg'
  const filename = `${id}${ext}`
  const filepath = path.join(productsDir, filename)
  await fs.promises.writeFile(filepath, file.buffer)
  return { url: `/uploads/products/${filename}`, public_id: filename }
}

export async function saveLocalBanner(file) {
  ensureDir()
  const id = uuidv4()
  const ext = path.extname(file.originalname).toLowerCase() || '.jpg'
  const filename = `${id}${ext}`
  const filepath = path.join(bannersDir, filename)
  await fs.promises.writeFile(filepath, file.buffer)
  return { url: `/uploads/banners/${filename}`, public_id: filename }
}

let cloudinary
if (process.env.CLOUDINARY_URL) {
  const mod = await import('cloudinary')
  cloudinary = mod.v2
  cloudinary.config({ url: process.env.CLOUDINARY_URL })
}

export async function saveCloud(file) {
  if (!cloudinary) return null
  const res = await new Promise((resolve, reject) => {
    const s = cloudinary.uploader.upload_stream({ folder: 'clickpro/products', resource_type: 'image' }, (err, result) => {
      if (err) reject(err)
      else resolve(result)
    })
    const pass = new stream.PassThrough()
    pass.end(file.buffer)
    pass.pipe(s)
  })
  return { url: res.secure_url, public_id: res.public_id }
}

export async function saveCloudBanner(file) {
  if (!cloudinary) return null
  const res = await new Promise((resolve, reject) => {
    const s = cloudinary.uploader.upload_stream({ folder: 'clickpro/banners', resource_type: 'image' }, (err, result) => {
      if (err) reject(err)
      else resolve(result)
    })
    const pass = new stream.PassThrough()
    pass.end(file.buffer)
    pass.pipe(s)
  })
  return { url: res.secure_url, public_id: res.public_id }
}

export async function removeLocal(public_id) {
  const filepath = path.join(productsDir, public_id)
  if (fs.existsSync(filepath)) await fs.promises.unlink(filepath)
}

export async function removeLocalBanner(public_id) {
  const filepath = path.join(bannersDir, public_id)
  if (fs.existsSync(filepath)) await fs.promises.unlink(filepath)
}

export async function removeCloud(public_id) {
  if (!cloudinary) return
  await cloudinary.uploader.destroy(public_id, { resource_type: 'image' })
}

export async function removeCloudBanner(public_id) {
  if (!cloudinary) return
  await cloudinary.uploader.destroy(public_id, { resource_type: 'image' })
}