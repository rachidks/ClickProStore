export default function ImageGallery({ images = [], onDelete, onReplace, onReorder, onSetPrimary }) {
  const drag = {}
  const handleDragStart = (e, idx) => { drag.idx = idx }
  const handleDrop = (e, idx) => {
    e.preventDefault()
    if (drag.idx === undefined) return
    const arr = [...images]
    const [item] = arr.splice(drag.idx, 1)
    arr.splice(idx, 0, item)
    onReorder(arr)
  }
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {images.map((img, idx) => (
        <div key={img.public_id || img._id || idx} draggable onDragStart={(e)=>handleDragStart(e, idx)} onDragOver={(e)=>e.preventDefault()} onDrop={(e)=>handleDrop(e, idx)} className="relative rounded-xl overflow-hidden bg-gray-100">
          <img src={img.url} alt={img.alt} className="w-full h-32 object-cover" />
          <div className="absolute inset-x-0 bottom-0 p-2 flex gap-2 justify-end bg-black/40">
            <button onClick={()=>onSetPrimary(idx)} className={`px-2 py-1 rounded ${img.primary?'bg-yellow-500':'bg-white/80 text-black'}`}>Primary</button>
            <label className="px-2 py-1 rounded bg-blue-600 text-white cursor-pointer">
              Replace
              <input type="file" className="hidden" accept="image/png,image/jpeg,image/webp" onChange={(e)=>onReplace(idx, e.target.files[0])} />
            </label>
            <button onClick={()=>onDelete(idx)} className="px-2 py-1 rounded bg-red-600 text-white">Delete</button>
          </div>
        </div>
      ))}
    </div>
  )
}