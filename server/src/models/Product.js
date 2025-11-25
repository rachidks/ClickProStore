import mongoose from 'mongoose'

const ReviewSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    rating: { type: Number, min: 1, max: 5 },
    commentAr: String,
    commentEn: String
  },
  { timestamps: true }
)

const ImageSchema = new mongoose.Schema({
  url: String,
  public_id: String,
  alt: String,
  primary: { type: Boolean, default: false }
}, { _id: true })

const ProductSchema = new mongoose.Schema(
  {
    titleAr: { type: String, required: true },
    titleEn: { type: String, required: true },
    descShortAr: { type: String, required: true },
    descShortEn: { type: String, required: true },
    descLongAr: { type: String, required: true },
    descLongEn: { type: String, required: true },
    features: [{ type: String }],
    priceMAD: { type: Number, required: true },
    category: { type: String, index: true },
    images: [ImageSchema],
    stock: { type: Number, default: 100 },
    promo: {
      active: { type: Boolean, default: false },
      discountPercent: { type: Number, default: 0 },
      endsAt: { type: Date }
    },
    options: [{ type: String }],
    reviews: [ReviewSchema]
  },
  { timestamps: true }
)

export default mongoose.model('Product', ProductSchema)