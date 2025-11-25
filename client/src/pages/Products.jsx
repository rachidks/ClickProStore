import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import api from '../api'
import ProductCard from '../components/ProductCard'
import i18next from '../i18n'

export default function Products() {
  const [products, setProducts] = useState([])
  const [sp, setSp] = useSearchParams()
  const q = sp.get('q') || ''
  const category = sp.get('category') || ''
  useEffect(() => {
    const params = {}
    if (q) params.q = q
    if (category) params.category = category
    api.get('/products', { params }).then(r=>setProducts(r.data))
  }, [q, category])
  const cats = useMemo(() => Array.from(new Set(products.map(p=>p.category).filter(Boolean))), [products])
  const setCategory = (c) => {
    const n = new URLSearchParams(sp)
    if (c) n.set('category', c); else n.delete('category')
    setSp(n, { replace: true })
  }
  return (
    <div className="max-w-6xl mx-auto px-4 mt-6">
      <div className="flex mb-4">
        <input defaultValue={q} onBlur={(e)=>{ const n=new URLSearchParams(sp); const v=e.target.value.trim(); if (v) n.set('q', v); else n.delete('q'); setSp(n, { replace: true }) }} placeholder={i18next.t('search_placeholder')} className="flex-1 px-3 py-2 rounded-lg border" />
      </div>
      <div className="flex gap-2 overflow-x-auto pb-2 mb-4">
        <button onClick={()=>setCategory('')} className={`px-3 py-1 rounded-full border ${!category?'bg-brand-600 text-white':'bg-white dark:bg-gray-800'}`}>{i18next.language==='en'?'All':'الكل'}</button>
        {cats.map(c=> (
          <button key={c} onClick={()=>setCategory(c)} className={`px-3 py-1 rounded-full border ${category===c?'bg-brand-600 text-white':'bg-white dark:bg-gray-800'}`}>{c}</button>
        ))}
      </div>
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {products.map(p=> <ProductCard key={p._id} product={p} />)}
      </div>
    </div>
  )
}