import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import api from '../../api'
import ImageUploader from '../../components/ImageUploader'
import ImageGallery from '../../components/ImageGallery'
import { showToast } from '../../components/Toast'

export default function ImageManager() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(false)
  const load = () => api.get('/products/'+id).then(r=>setProduct(r.data))
  useEffect(() => { load() }, [id])
  const onUploaded = (images) => setProduct(p=> ({...p, images}))
  const del = async (idx) => {
    const img = product.images[idx]
    setLoading(true)
    try {
      const r = await api.delete(`/products/${id}/images/${img._id || img.public_id}`)
      setProduct(p=> ({...p, images: r.data.images}))
      showToast('Image deleted')
    } catch (e) { showToast('Delete failed') } finally { setLoading(false) }
  }
  const replace = async (idx, file) => {
    const img = product.images[idx]
    const fd = new FormData()
    fd.append('image', file)
    setLoading(true)
    try {
      const r = await api.put(`/products/${id}/images/${img._id || img.public_id}`, fd)
      setProduct(p=> ({...p, images: r.data.images}))
      showToast('Image replaced')
    } catch (e) { showToast('Replace failed') } finally { setLoading(false) }
  }
  const reorder = async (arr) => {
    setLoading(true)
    try {
      const r = await api.put(`/products/${id}/images`, { images: arr })
      setProduct(p=> ({...p, images: r.data.images}))
      showToast('Images reordered')
    } catch (e) { showToast('Reorder failed') } finally { setLoading(false) }
  }
  const setPrimary = async (idx) => {
    const arr = product.images.map((it, i) => ({ ...it, primary: i === idx }))
    await reorder(arr)
  }
  if (!product) return <div className="max-w-6xl mx-auto px-4 mt-6">Loading…</div>
  return (
    <div className="max-w-6xl mx-auto px-4 mt-6 space-y-4">
      <h1 className="text-xl font-semibold">Manage Images — {product.titleEn}</h1>
      <ImageUploader productId={id} onUploaded={onUploaded} />
      <ImageGallery images={product.images} onDelete={del} onReplace={replace} onReorder={reorder} onSetPrimary={setPrimary} />
      {loading && <div className="text-sm text-gray-500">Saving…</div>}
    </div>
  )
}