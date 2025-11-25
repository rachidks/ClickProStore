import express from 'express'
import Product from '../models/Product.js'
import auth from '../middleware/auth.js'
import multer from 'multer'
import { saveLocal, saveCloud, removeLocal, removeCloud } from '../utils/storage.js'

const router = express.Router()

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const ok = ['image/jpeg', 'image/png', 'image/webp', 'image/jpg'].includes(file.mimetype)
    cb(ok ? null : new Error('Invalid file type'), ok)
  }
})

router.get('/', async (req, res) => {
  const { q, category, promo } = req.query
  const filter = {}
  if (category) filter.category = category
  if (promo === 'true') filter['promo.active'] = true
  let products = await Product.find(filter).sort({ createdAt: -1 })
  if (q) {
    const s = q.toLowerCase()
    products = products.filter(
      (p) =>
        p.titleAr.toLowerCase().includes(s) ||
        p.titleEn.toLowerCase().includes(s) ||
        p.category.toLowerCase().includes(s)
    )
  }
  res.json(products)
})

router.get('/:id', async (req, res) => {
  const p = await Product.findById(req.params.id)
  if (!p) return res.status(404).json({ message: 'Not found' })
  res.json(p)
})

router.post('/', auth, async (req, res) => {
  const p = await Product.create(req.body)
  res.status(201).json(p)
})

router.put('/:id', auth, async (req, res) => {
  const p = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true })
  if (!p) return res.status(404).json({ message: 'Not found' })
  res.json(p)
})

router.delete('/:id', auth, async (req, res) => {
  const p = await Product.findByIdAndDelete(req.params.id)
  if (!p) return res.status(404).json({ message: 'Not found' })
  res.json({ message: 'Deleted' })
})

router.post('/:id/images', auth, upload.array('images', 10), async (req, res) => {
  const p = await Product.findById(req.params.id)
  if (!p) return res.status(404).json({ message: 'Not found' })
  const results = []
  for (const file of req.files || []) {
    const cloud = await saveCloud(file)
    const saved = cloud || (await saveLocal(file))
    const alt = `${p.titleEn} / ${p.titleAr}`
    p.images.push({ url: saved.url, public_id: saved.public_id, alt })
    results.push({ url: saved.url, public_id: saved.public_id, alt })
  }
  await p.save()
  res.json({ success: true, images: p.images })
})

router.delete('/:id/images/:imageId', auth, async (req, res) => {
  const p = await Product.findById(req.params.id)
  if (!p) return res.status(404).json({ message: 'Not found' })
  const idx = p.images.findIndex((img) => (img._id?.toString() === req.params.imageId) || (img.public_id === req.params.imageId))
  if (idx === -1) return res.status(404).json({ message: 'Image not found' })
  const img = p.images[idx]
  await removeCloud(img.public_id)
  await removeLocal(img.public_id)
  p.images.splice(idx, 1)
  await p.save()
  res.json({ success: true, images: p.images })
})

router.put('/:id/images/:imageId', auth, upload.single('image'), async (req, res) => {
  const p = await Product.findById(req.params.id)
  if (!p) return res.status(404).json({ message: 'Not found' })
  const idx = p.images.findIndex((img) => (img._id?.toString() === req.params.imageId) || (img.public_id === req.params.imageId))
  if (idx === -1) return res.status(404).json({ message: 'Image not found' })
  const old = p.images[idx]
  await removeCloud(old.public_id)
  await removeLocal(old.public_id)
  const file = req.file
  const cloud = await saveCloud(file)
  const saved = cloud || (await saveLocal(file))
  const alt = `${p.titleEn} / ${p.titleAr}`
  p.images[idx] = { url: saved.url, public_id: saved.public_id, alt, primary: old.primary }
  await p.save()
  res.json({ success: true, images: p.images })
})

router.put('/:id/images', auth, async (req, res) => {
  const p = await Product.findByIdAndUpdate(req.params.id, { images: req.body.images }, { new: true })
  if (!p) return res.status(404).json({ message: 'Not found' })
  res.json({ success: true, images: p.images })
})

export default router