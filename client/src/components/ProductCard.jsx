import { Link } from 'react-router-dom'
import i18next from '../i18n'

export default function ProductCard({ product }) {
  const name = i18next.language === 'en' ? product.titleEn : product.titleAr
  const desc = i18next.language === 'en' ? product.descShortEn : product.descShortAr
  const discounted = product.promo?.active
  const price = product.priceMAD
  const finalPrice = discounted ? Math.round(price * (1 - (product.promo.discountPercent || 0) / 100)) : price
  const imgs = product.images || []
  const primaryIdx = imgs.findIndex(i=>i.primary)
  const cover = primaryIdx !== -1 ? imgs[primaryIdx] : imgs[0]
  const badges = []
  if (discounted) badges.push({ label: i18next.language==='en'?'Limited Offer':'عرض محدود', color: 'bg-indigo-100 text-indigo-700' })
  if ((product.categoryName||'').toLowerCase().includes('stream')) badges.push({ label: i18next.language==='en'?'Most Popular':'الأكثر شعبية', color: 'bg-pink-100 text-pink-700' })
  if ((product.titleEn||'').toLowerCase().includes('canva') || (product.titleAr||'').includes('كانفا')) badges.push({ label: i18next.language==='en'?'Top Seller':'الأكثر مبيعًا', color: 'bg-yellow-100 text-yellow-700' })
  if (product.instantDelivery) badges.push({ label: i18next.language==='en'?'Fast Delivery':'تسليم سريع', color: 'bg-green-100 text-green-700' })
  return (
    <div className="rounded-2xl shadow-sm bg-white dark:bg-gray-800 p-4">
      {cover ? (
        <div className="relative mb-3">
          <img src={cover.url} alt={cover.alt || name} className="w-full h-36 object-cover rounded-xl" loading="lazy" />
          <div className="absolute top-2 left-2 flex flex-wrap gap-2">
            {badges.slice(0,3).map((b, i) => (
              <span key={i} className={`text-[11px] px-2 py-1 rounded ${b.color} backdrop-blur`}>{b.label}</span>
            ))}
          </div>
        </div>
      ) : (
        <div className="h-36 rounded-xl bg-gradient-to-br from-brand-200 to-brand-400 mb-3"></div>
      )}
      <h3 className="font-semibold text-lg mb-1 text-gray-900 dark:text-white">{name}</h3>
      <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">{desc}</p>
      <div className="flex items-center gap-2 mb-3">
        {discounted && <span className="text-xs px-2 py-1 rounded bg-green-100 text-green-700">-{product.promo.discountPercent}%</span>}
        <span className="font-bold text-brand-700 dark:text-brand-300">{finalPrice} {i18next.t('mad')}</span>
      </div>
      <div className="flex gap-2">
        <Link to={`/products/${product._id}`} className="flex-1 px-3 py-2 rounded-lg bg-brand-600 text-white text-center">Details</Link>
        <a href={`https://wa.me/${wa}?text=${encodeURIComponent(i18next.language==='en'?`Hello, I want to buy this service:\nProduct: ${name}\nPrice: ${finalPrice} MAD\nQuantity: 1\n\nThanks`:`سلام، بغيت نشري هاد الخدمة:\nProduct: ${name}\nPrice: ${finalPrice} MAD\nQuantity: 1\n\nشكراً`)}`} target="_blank" className="px-3 py-2 rounded-lg bg-green-600 text-white">{i18next.t('buy_whatsapp')}</a>
      </div>
    </div>
  )
}
  const wa = import.meta.env.VITE_WHATSAPP_NUMBER || '212693040511'