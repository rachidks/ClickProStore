import express from 'express'
import Order from '../models/Order.js'
import Product from '../models/Product.js'
import auth from '../middleware/auth.js'

const router = express.Router()

router.get('/', auth, async (req, res) => {
  const orders = await Order.find({})
  const totalSales = orders.reduce((s, o) => s + (o.totalMAD || 0), 0)
  const daily = {}
  for (const o of orders) {
    const d = new Date(o.createdAt).toISOString().slice(0, 10)
    daily[d] = (daily[d] || 0) + 1
  }
  const perfAgg = await Order.aggregate([
    { $group: { _id: '$product', orders: { $sum: 1 }, revenue: { $sum: '$totalMAD' } } },
    { $sort: { revenue: -1 } },
    { $limit: 10 }
  ])
  const populated = await Product.populate(perfAgg, { path: '_id', select: 'titleEn titleAr priceMAD' })
  res.json({ totalSales, dailyOrders: daily, productPerformance: populated })
})

export default router