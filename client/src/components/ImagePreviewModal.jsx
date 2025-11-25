export default function ImagePreviewModal({ open, image, onClose }) {
  if (!open) return null
  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50" onClick={onClose}>
      <img src={image?.url} alt={image?.alt} className="max-h-[80vh] max-w-[90vw] object-contain" />
    </div>
  )
}