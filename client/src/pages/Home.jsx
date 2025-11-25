import { useEffect, useState } from 'react'
import api from '../api'
import ProductCard from '../components/ProductCard'
import i18next from '../i18n'
import HeroAnimated from '../components/HeroAnimated'
import TestimonialsCarousel from '../components/TestimonialsCarousel'

export default function Home() {
  const [products, setProducts] = useState([])
  const [banners, setBanners] = useState([])
  useEffect(() => {
    api.get('/products?promo=true').then(r=>setProducts(r.data))
    api.get('/banners').then(r=>setBanners(r.data))
  }, [])
  const banner = banners[0]
  const wa = import.meta.env.VITE_WHATSAPP_NUMBER || '212693040511'
  return (
    <div>
      <section className="max-w-6xl mx-auto px-4 mt-6">
        {banner ? (
          <div className="relative rounded-3xl overflow-hidden h-[22rem] md:h-[26rem] shadow-lg">
            <img src={banner.image?.url} alt={banner.image?.alt} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-br from-brand-900/40 via-purple-900/30 to-brand-600/30"></div>
            <div className="absolute inset-0 flex items-center">
              <div className="p-8 md:p-12 text-white max-w-2xl">
                <span className="inline-block mb-3 px-3 py-1 rounded-full bg-white/20 backdrop-blur text-sm">{i18next.language==='en'?'Limited Offer':'عرض خاص'}</span>
                <h1 className="text-3xl md:text-5xl font-bold mb-3 leading-tight">{i18next.language==='en'?(banner.titleEn||''):(banner.titleAr||'')}</h1>
                <p className="text-white/85 text-base md:text-lg">{i18next.language==='en'?(banner.subtitleEn||''):(banner.subtitleAr||'')}</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a href="#featured" className="px-5 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 transition text-white">{i18next.language==='en'?'Explore':'استكشف'}</a>
                <a href={`https://wa.me/${wa}`} target="_blank" className="px-5 py-3 rounded-xl bg-green-600 hover:bg-green-700 transition text-white">WhatsApp</a>
                </div>
              </div>
            </div>
            <HeroAnimated />
          </div>
        ) : (
          <div className="rounded-3xl bg-gradient-to-br from-brand-200 via-purple-200 to-brand-400 p-8">
            <h1 className="text-2xl md:text-4xl font-bold mb-3">{i18next.language==='en'?'Premium Digital Services for Morocco':'خدمات رقمية بريميوم للمغرب'}</h1>
            <p className="text-gray-700">{i18next.language==='en'?'Modern store for subscriptions, growth and development':'متجر حديث للاشتراكات، النمو والتطوير'}</p>
            <div className="mt-6 flex gap-3">
              <a href="#featured" className="px-4 py-2 rounded-lg bg-brand-600 text-white">Explore</a>
              <a href={`https://wa.me/${wa}`} target="_blank" className="px-4 py-2 rounded-lg bg-green-600 text-white">WhatsApp</a>
            </div>
          </div>
        )}
      </section>
      <TestimonialsCarousel />
      <section id="featured" className="max-w-6xl mx-auto px-4 mt-8">
        <h2 className="text-xl font-semibold mb-4">{i18next.language==='en'?'Featured Offers':'عروض مميزة'}</h2>
        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
          {products.map(p=> <ProductCard key={p._id} product={p} />)}
        </div>
      </section>
    </div>
  )
}