import { useState } from 'react'
import api from '../api'
import { showToast } from './Toast'

export default function ImageUploader({ productId, onUploaded }) {
  const [loading, setLoading] = useState(false)
  const [files, setFiles] = useState([])
  const onChange = (e) => setFiles(Array.from(e.target.files || []))
  const upload = async () => {
    if (!files.length) return
    setLoading(true)
    const fd = new FormData()
    files.forEach(f => fd.append('images', f))
    try {
      const r = await api.post(`/products/${productId}/images`, fd)
      onUploaded(r.data.images)
      showToast('Images uploaded')
      setFiles([])
    } catch (e) {
      showToast('Upload failed')
    } finally {
      setLoading(false)
    }
  }
  return (
    <div className="rounded-xl bg-white dark:bg-gray-800 p-4 shadow">
      <input type="file" multiple accept="image/png,image/jpeg,image/webp" onChange={onChange} />
      <button disabled={loading} onClick={upload} className="ml-2 px-3 py-2 rounded bg-brand-600 text-white">Upload</button>
    </div>
  )
}