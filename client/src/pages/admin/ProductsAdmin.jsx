import { useEffect, useState } from 'react'
import api from '../../api'

export default function ProductsAdmin() {
  const [list, setList] = useState([])
  const [editing, setEditing] = useState(null)
  const [form, setForm] = useState({ titleAr:'', titleEn:'', descShortAr:'', descShortEn:'', descLongAr:'', descLongEn:'', priceMAD:0, category:'', images:[] })
  const load = () => api.get('/products').then(r=>setList(r.data))
  useEffect(() => { load() }, [])
  const save = async () => {
    if (editing) await api.put('/products/'+editing._id, form)
    else await api.post('/products', form)
    setEditing(null)
    setForm({ titleAr:'', titleEn:'', descShortAr:'', descShortEn:'', descLongAr:'', descLongEn:'', priceMAD:0, category:'', images:[] })
    load()
  }
  const del = async (id) => { await api.delete('/products/'+id); load() }
  return (
    <div className="max-w-6xl mx-auto px-4 mt-6 grid md:grid-cols-2 gap-6">
      <div className="space-y-2">
        {list.map(p=> (
          <div key={p._id} className="p-3 rounded-xl bg-white dark:bg-gray-800 shadow flex justify-between">
            <div>{p.titleEn} - {p.priceMAD} MAD</div>
            <div className="flex gap-2">
              <button onClick={()=>{setEditing(p); setForm(p)}} className="px-2 py-1 rounded bg-brand-600 text-white">Edit</button>
              <button onClick={()=>del(p._id)} className="px-2 py-1 rounded bg-red-600 text-white">Delete</button>
              <a href={`/admin/products/${p._id}/images`} className="px-2 py-1 rounded bg-blue-600 text-white">Images</a>
            </div>
          </div>
        ))}
      </div>
      <div className="p-4 rounded-xl bg-white dark:bg-gray-800 shadow">
        <h3 className="font-semibold mb-2">{editing?'Edit':'Add'} Product</h3>
        <div className="grid grid-cols-2 gap-2">
          {Object.keys(form).filter(k=>k!=='images').map(k=> (
            <input key={k} value={form[k]} onChange={e=>setForm({...form,[k]: e.target.value})} placeholder={k} className="px-3 py-2 border rounded" />
          ))}
        </div>
        <button onClick={save} className="mt-3 px-3 py-2 rounded bg-brand-600 text-white">Save</button>
      </div>
    </div>
  )
}