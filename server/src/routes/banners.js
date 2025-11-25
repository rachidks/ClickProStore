import express from 'express'
import auth from '../middleware/auth.js'
import multer from 'multer'
import Banner from '../models/Banner.js'
import { saveLocalBanner, saveCloudBanner, removeLocalBanner, removeCloudBanner } from '../utils/storage.js'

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
  const banners = await Banner.find({ active: true }).sort({ createdAt: -1 })
  res.json(banners)
})

router.post('/', auth, upload.single('image'), async (req, res) => {
  const file = req.file
  const cloud = await saveCloudBanner(file)
  const saved = cloud || (await saveLocalBanner(file))
  const data = {
    titleAr: req.body.titleAr || '',
    titleEn: req.body.titleEn || '',
    subtitleAr: req.body.subtitleAr || '',
    subtitleEn: req.body.subtitleEn || '',
    active: req.body.active !== 'false',
    image: { url: saved.url, public_id: saved.public_id, alt: (req.body.titleEn || req.body.titleAr || 'Banner') }
  }
  const b = await Banner.create(data)
  res.status(201).json({ success: true, banner: b })
})

router.put('/:id', auth, async (req, res) => {
  const b = await Banner.findByIdAndUpdate(req.params.id, req.body, { new: true })
  if (!b) return res.status(404).json({ message: 'Not found' })
  res.json({ success: true, banner: b })
})

router.delete('/:id', auth, async (req, res) => {
  const b = await Banner.findById(req.params.id)
  if (!b) return res.status(404).json({ message: 'Not found' })
  if (b.image?.public_id) {
    await removeCloudBanner(b.image.public_id)
    await removeLocalBanner(b.image.public_id)
  }
  await Banner.deleteOne({ _id: b._id })
  res.json({ success: true })
})

export default router