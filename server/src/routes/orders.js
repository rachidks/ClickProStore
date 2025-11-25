import express from 'express'
import Order from '../models/Order.js'
import Product from '../models/Product.js'
import { buildWhatsAppMessage, buildWhatsAppLink } from '../utils/whatsapp.js'
import auth from '../middleware/auth.js'

const router = express.Router()

router.post('/', async (req, res) => {
  const { productId, quantity = 1, lang = 'ar', name, phone } = req.body
  const product = await Product.findById(productId)
  if (!product) return res.status(404).json({ message: 'Product not found' })
  const price = product.priceMAD
  const totalMAD = price * quantity
  const msg = buildWhatsAppMessage({ lang, productName: lang === 'en' ? product.titleEn : product.titleAr, priceMAD: price, quantity })
  const wa = buildWhatsAppLink(msg)
  const order = await Order.create({ product: product._id, quantity, totalMAD, lang, name, phone })
  res.status(201).json({ orderId: order._id, message: msg, whatsappUrl: wa })
})

router.get('/', auth, async (req, res) => {
  const orders = await Order.find({}).populate('product', 'titleAr titleEn priceMAD')
  res.json(orders)
})

router.put('/:id', auth, async (req, res) => {
  const o = await Order.findByIdAndUpdate(req.params.id, req.body, { new: true })
  if (!o) return res.status(404).json({ message: 'Not found' })
  res.json(o)
})


export default router