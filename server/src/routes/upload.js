import express from 'express'
import multer from 'multer'
import path from 'path'
import { fileURLToPath } from 'url'
import auth from '../middleware/auth.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, '../../uploads')),
  filename: (req, file, cb) => cb(null, Date.now() + '_' + file.originalname.replace(/\s+/g, '_'))
})
const upload = multer({ storage })

const router = express.Router()

router.post('/', auth, upload.single('image'), (req, res) => {
  res.json({ url: '/uploads/' + req.file.filename })
})

export default router