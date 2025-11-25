import { useEffect, useState } from 'react'

export default function Toast() {
  const [msg, setMsg] = useState('')
  useEffect(() => {
    const handler = (e) => setMsg(e.detail)
    window.addEventListener('toast', handler)
    return () => window.removeEventListener('toast', handler)
  }, [])
  if (!msg) return null
  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 bg-black/80 text-white px-4 py-2 rounded-lg" onAnimationEnd={()=>setMsg('')}>{msg}</div>
  )
}

export function showToast(text) {
  window.dispatchEvent(new CustomEvent('toast', { detail: text }))
}