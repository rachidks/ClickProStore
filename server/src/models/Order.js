import mongoose from 'mongoose'

const OrderSchema = new mongoose.Schema(
  {
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
    name: String,
    phone: String,
    quantity: { type: Number, default: 1 },
    totalMAD: Number,
    lang: { type: String, default: 'ar' },
    status: { type: String, default: 'pending' }
  },
  { timestamps: true }
)

export default mongoose.model('Order', OrderSchema)