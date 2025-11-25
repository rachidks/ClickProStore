import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import api from '../api'
import i18next from '../i18n'
import { Helmet } from 'react-helmet-async'

export default function ProductDetails() {
  const { id } = useParams()
  const [p, setP] = useState(null)
  const [qty, setQty] = useState(1)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  useEffect(() => { api.get('/products/'+id).then(r=>setP(r.data)) }, [id])
  const imgs = p?.images && p.images.length ? p.images : []
  const primaryIdx = imgs.length ? (imgs.findIndex(i=>i.primary) !== -1 ? imgs.findIndex(i=>i.primary) : 0) : 0
  useEffect(()=>{ setActive(primaryIdx) }, [primaryIdx])
  if (!p) return <div className="max-w-6xl mx-auto px-4 mt-6">Loading…</div>
  const name = i18next.language==='en'?p.titleEn:p.titleAr
  const descLong = i18next.language==='en'?p.descLongEn:p.descLongAr
  const price = p.promo?.active ? Math.round(p.priceMAD*(1-(p.promo.discountPercent||0)/100)) : p.priceMAD
  const msg = i18next.language==='en'?`Hello, I want to buy this service:\nProduct: ${name}\nPrice: ${price} MAD\nQuantity: ${qty}\n\nThanks`:`سلام، بغيت نشري هاد الخدمة:\nProduct: ${name}\nPrice: ${price} MAD\nQuantity: ${qty}\n\nشكراً`
  const wa = import.meta.env.VITE_WHATSAPP_NUMBER || '212693040511'
  return (
    <div className="max-w-6xl mx-auto px-4 mt-6">
      <Helmet>
        <title>{name} | ClickPro</title>
        <meta name="description" content={descLong.slice(0,160)} />
      </Helmet>
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          {imgs.length>0 ? (
            <div>
              <div className="rounded-3xl overflow-hidden bg-gray-100 h-64 flex items-center justify-center">
                {imgs[active] ? (
                  <img onClick={()=>setOpen(true)} src={imgs[active].url} alt={imgs[active].alt} className="h-full w-full object-cover hover:scale-105 transition" />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-brand-200 to-brand-400" />
                )}
              </div>
              <div className="flex gap-2 mt-2 overflow-x-auto">
                {imgs.map((im, idx)=> (
                  <img key={im.public_id||idx} src={im.url} alt={im.alt} onClick={()=>setActive(idx)} className={`h-16 w-24 object-cover rounded-lg cursor-pointer ${idx===active?'ring-2 ring-brand-600':''}`} />
                ))}
              </div>
            </div>
          ) : (
            <div className="rounded-3xl bg-gradient-to-br from-brand-200 to-brand-400 h-64"></div>
          )}
        </div>
        <div>
          <h1 className="text-2xl font-bold mb-2">{name}</h1>
          <p className="text-gray-700 dark:text-gray-300 mb-3">{descLong}</p>
          <div className="flex items-center gap-3 mb-4">
            <span className="text-xl font-bold text-brand-700 dark:text-brand-300">{price} {i18next.t('mad')}</span>
            {p.promo?.active && p.promo.endsAt && <span className="text-sm">Ends in</span>}
          </div>
          <div className="flex items-center gap-2 mb-4">
            <input type="number" min="1" value={qty} onChange={e=>setQty(parseInt(e.target.value)||1)} className="w-20 px-3 py-2 rounded-lg border" />
            <a href={`https://wa.me/${wa}?text=${encodeURIComponent(msg)}`} target="_blank" className="px-4 py-2 rounded-lg bg-green-600 text-white">{i18next.t('buy_whatsapp')}</a>
          </div>
        </div>
      </div>
      {open && imgs[active] && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50" onClick={()=>setOpen(false)}>
          <img src={imgs[active].url} alt={imgs[active].alt} className="max-h-[80vh] max-w-[90vw] object-contain" />
        </div>
      )}
    </div>
  )
}