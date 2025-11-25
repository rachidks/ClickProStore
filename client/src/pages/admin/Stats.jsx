import { useEffect, useState } from 'react'
import api from '../../api'

export default function Stats() {
  const [stats, setStats] = useState({ totalSales: 0, dailyOrders: {}, productPerformance: [] })
  useEffect(() => { api.get('/stats').then(r=>setStats(r.data)) }, [])
  const days = Object.entries(stats.dailyOrders).slice(-7)
  return (
    <div className="max-w-6xl mx-auto px-4 mt-6 space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="rounded-xl p-6 bg-white dark:bg-gray-800 shadow">
          <div className="text-sm">Total Sales</div>
          <div className="text-2xl font-bold">{stats.totalSales} MAD</div>
        </div>
        <div className="rounded-xl p-6 bg-white dark:bg-gray-800 shadow">
          <div className="text-sm">Daily Orders (7d)</div>
          <div className="text-sm mt-2">{days.map(([d,c])=>`${d}: ${c}`).join(' • ')}</div>
        </div>
      </div>
      <div className="rounded-xl p-6 bg-white dark:bg-gray-800 shadow">
        <div className="font-semibold mb-3">Top Products</div>
        <div className="space-y-2">
          {stats.productPerformance.map(item => (
            <div key={item._id?._id||Math.random()} className="flex justify-between">
              <div>{item._id?.titleEn || 'Product'}</div>
              <div className="text-sm">{item.revenue} MAD • {item.orders} orders</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}