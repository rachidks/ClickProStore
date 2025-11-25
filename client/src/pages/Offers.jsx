import { useEffect, useState } from 'react'
import api from '../api'
import ProductCard from '../components/ProductCard'

export default function Offers() {
  const [products, setProducts] = useState([])
  useEffect(() => { api.get('/products?promo=true').then(r=>setProducts(r.data)) }, [])
  return (
    <div className="max-w-6xl mx-auto px-4 mt-6">
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
        {products.map(p=> <ProductCard key={p._id} product={p} />)}
      </div>
    </div>
  )
}