import { useEffect, useState } from 'react'
import api from '../../api'
import { showToast } from '../../components/Toast'

export default function BannersAdmin() {
  const [list, setList] = useState([])
  const [titleAr, setTitleAr] = useState('')
  const [titleEn, setTitleEn] = useState('')
  const [subtitleAr, setSubtitleAr] = useState('')
  const [subtitleEn, setSubtitleEn] = useState('')
  const [file, setFile] = useState(null)
  const load = () => api.get('/banners').then(r=>setList(r.data))
  useEffect(() => { load() }, [])
  const upload = async () => {
    if (!file) return
    const fd = new FormData()
    fd.append('image', file)
    fd.append('titleAr', titleAr)
    fd.append('titleEn', titleEn)
    fd.append('subtitleAr', subtitleAr)
    fd.append('subtitleEn', subtitleEn)
    try {
      await api.post('/banners', fd)
      showToast('Banner uploaded')
      setTitleAr(''); setTitleEn(''); setSubtitleAr(''); setSubtitleEn(''); setFile(null)
      load()
    } catch { showToast('Upload failed') }
  }
  const remove = async (id) => { await api.delete('/banners/'+id); showToast('Banner deleted'); load() }
  const toggle = async (id, active) => { await api.put('/banners/'+id, { active }); load() }
  return (
    <div className="max-w-6xl mx-auto px-4 mt-6 grid md:grid-cols-2 gap-6">
      <div className="rounded-xl bg-white dark:bg-gray-800 p-4 shadow">
        <h3 className="font-semibold mb-2">Add Banner</h3>
        <div className="grid grid-cols-2 gap-2">
          <input value={titleAr} onChange={e=>setTitleAr(e.target.value)} placeholder="titleAr" className="px-3 py-2 border rounded" />
          <input value={titleEn} onChange={e=>setTitleEn(e.target.value)} placeholder="titleEn" className="px-3 py-2 border rounded" />
          <input value={subtitleAr} onChange={e=>setSubtitleAr(e.target.value)} placeholder="subtitleAr" className="px-3 py-2 border rounded" />
          <input value={subtitleEn} onChange={e=>setSubtitleEn(e.target.value)} placeholder="subtitleEn" className="px-3 py-2 border rounded" />
        </div>
        <input type="file" accept="image/png,image/jpeg,image/webp" onChange={e=>setFile(e.target.files[0])} className="mt-2" />
        <button onClick={upload} className="mt-3 px-3 py-2 rounded bg-brand-600 text-white">Upload</button>
      </div>
      <div className="space-y-2">
        {list.map(b=> (
          <div key={b._id} className="p-3 rounded-xl bg-white dark:bg-gray-800 shadow flex items-center gap-3 justify-between">
            <div className="flex items-center gap-3">
              <img src={b.image?.url} alt={b.image?.alt} className="h-16 w-28 object-cover rounded" />
              <div>
                <div className="font-semibold">{b.titleEn || b.titleAr}</div>
                <div className="text-sm text-gray-500">{b.subtitleEn || b.subtitleAr}</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={()=>toggle(b._id, !b.active)} className="px-2 py-1 rounded bg-gray-200">{b.active?'Disable':'Enable'}</button>
              <button onClick={()=>remove(b._id)} className="px-2 py-1 rounded bg-red-600 text-white">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}