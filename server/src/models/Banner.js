import mongoose from 'mongoose'

const ImageSchema = new mongoose.Schema({ url: String, public_id: String, alt: String }, { _id: false })

const BannerSchema = new mongoose.Schema(
  {
    titleAr: String,
    titleEn: String,
    subtitleAr: String,
    subtitleEn: String,
    image: ImageSchema,
    active: { type: Boolean, default: true }
  },
  { timestamps: true }
)

export default mongoose.model('Banner', BannerSchema)