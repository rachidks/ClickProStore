import { useEffect, useState } from 'react'
import api from '../api'
import ProductCard from '../components/ProductCard'

export default function Categories() {
  const [products, setProducts] = useState([])
  const [cat, setCat] = useState('')
  useEffect(() => { api.get('/products').then(r=>setProducts(r.data)) }, [])
  const cats = Array.from(new Set(products.map(p=>p.category)))
  const filtered = cat?products.filter(p=>p.category===cat):products
  return (
    <div className="max-w-6xl mx-auto px-4 mt-6">
      <div className="flex gap-2 mb-4">
        <button onClick={()=>setCat('')} className={`px-3 py-1 rounded ${cat===''?'bg-brand-600 text-white':'bg-gray-200'}`}>All</button>
        {cats.map(c=> <button key={c} onClick={()=>setCat(c)} className={`px-3 py-1 rounded ${cat===c?'bg-brand-600 text-white':'bg-gray-200'}`}>{c}</button>)}
      </div>
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
        {filtered.map(p=> <ProductCard key={p._id} product={p} />)}
      </div>
    </div>
  )
}