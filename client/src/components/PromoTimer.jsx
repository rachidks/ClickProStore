import { useEffect, useState } from 'react'

export default function PromoTimer({ endsAt }) {
  const [left, setLeft] = useState('')
  useEffect(() => {
    const id = setInterval(() => {
      const end = new Date(endsAt).getTime()
      const now = Date.now()
      const diff = Math.max(0, end - now)
      const d = Math.floor(diff / 86400000)
      const h = Math.floor((diff % 86400000) / 3600000)
      const m = Math.floor((diff % 3600000) / 60000)
      setLeft(`${d}d ${h}h ${m}m`)
    }, 1000)
    return () => clearInterval(id)
  }, [endsAt])
  return <span className="text-xs text-red-600">{left}</span>
}