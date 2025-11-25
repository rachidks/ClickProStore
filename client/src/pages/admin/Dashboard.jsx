import { Link } from 'react-router-dom'
import { useState } from 'react'
import api from '../../api'
import { showToast } from '../../components/Toast'

export default function Dashboard() {
  const [file, setFile] = useState(null)
  const uploadLogo = async () => {
    if (!file) return
    const fd = new FormData()
    fd.append('image', file)
    try {
      const r = await api.post('/upload', fd)
      localStorage.setItem('logoUrl', r.data.url)
      showToast('Logo updated')
      setFile(null)
    } catch { showToast('Logo upload failed') }
  }
  return (
    <div className="max-w-6xl mx-auto px-4 mt-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Link to="/admin/products" className="rounded-xl p-6 bg-white dark:bg-gray-800 shadow">Products</Link>
        <Link to="/admin/orders" className="rounded-xl p-6 bg-white dark:bg-gray-800 shadow">Orders</Link>
        <Link to="/admin/stats" className="rounded-xl p-6 bg-white dark:bg-gray-800 shadow">Stats</Link>
        <Link to="/admin/banners" className="rounded-xl p-6 bg-white dark:bg-gray-800 shadow">Banners</Link>
      </div>
      <div className="mt-6 rounded-xl p-6 bg-white dark:bg-gray-800 shadow">
        <h3 className="font-semibold mb-2">Branding — Logo</h3>
        <div className="flex items-center gap-3">
          <input type="file" accept="image/png,image/jpeg,image/webp" onChange={e=>setFile(e.target.files[0])} />
          <button onClick={uploadLogo} className="px-3 py-2 rounded bg-brand-600 text-white">Upload Logo</button>
        </div>
        <div className="mt-3 text-sm text-gray-600">After upload, header refreshes automatically using local storage.</div>
      </div>
    </div>
  )
}