import { useEffect, useState } from 'react'
import api from '../../api'

export default function OrdersAdmin() {
  const [orders, setOrders] = useState([])
  const load = () => api.get('/orders').then(r=>setOrders(r.data))
  useEffect(() => { load() }, [])
  const update = async (id, status) => { await api.put('/orders/'+id, { status }); load() }
  return (
    <div className="max-w-6xl mx-auto px-4 mt-6">
      <div className="space-y-2">
        {orders.map(o => (
          <div key={o._id} className="p-3 rounded-xl bg-white dark:bg-gray-800 shadow flex justify-between">
            <div>
              <div className="font-semibold">{o.product?.titleEn || 'Product'} x{o.quantity}</div>
              <div className="text-sm text-gray-600">{o.totalMAD} MAD • {new Date(o.createdAt).toLocaleString()}</div>
            </div>
            <div className="flex gap-2 items-center">
              <span className="text-xs px-2 py-1 rounded bg-gray-200">{o.status}</span>
              <button onClick={()=>update(o._id,'done')} className="px-2 py-1 rounded bg-green-600 text-white">Done</button>
              <button onClick={()=>update(o._id,'cancelled')} className="px-2 py-1 rounded bg-red-600 text-white">Cancel</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}