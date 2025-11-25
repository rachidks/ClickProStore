import { useEffect, useRef, useState } from 'react'

const items = [
  { name: 'Youssef', text: 'خدمة سريعة واحترافية. فعلوا الاشتراك في دقائق.', rating: 5 },
  { name: 'Sara', text: 'أفضل سعر لكانفا برو، تواصل ممتاز عبر واتساب.', rating: 5 },
  { name: 'Adil', text: 'التسليم فوري على نتفلكس. أنصح بهم بشدة!', rating: 4 },
  { name: 'Hiba', text: 'دعم رائع وتوجيه واضح، تجربة ممتازة مع ClickPro.', rating: 5 }
]

export default function TestimonialsCarousel() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const timer = useRef(null)
  const enableAnim = (import.meta.env.VITE_ENABLE_ANIMATIONS ?? 'true') !== 'false'
  const [isMd, setIsMd] = useState(typeof window !== 'undefined' ? window.matchMedia('(min-width: 768px)').matches : false)

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)')
    const handler = () => setIsMd(mq.matches)
    handler()
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  const pageSize = isMd ? 2 : 1
  const pages = []
  for (let i = 0; i < items.length; i += pageSize) pages.push(items.slice(i, i + pageSize))

  useEffect(() => {
    if (!enableAnim) return
    if (paused) return
    timer.current = setInterval(() => setIndex(i => (i + 1) % pages.length), 3500)
    return () => clearInterval(timer.current)
  }, [paused, enableAnim, pages.length])

  useEffect(() => {
    if (index > pages.length - 1) setIndex(0)
  }, [pages.length])

  const prev = () => setIndex(i => (i - 1 + pages.length) % pages.length)
  const next = () => setIndex(i => (i + 1) % pages.length)

  let startX = 0
  const onTouchStart = (e) => { startX = e.touches[0].clientX; setPaused(true) }
  const onTouchEnd = (e) => {
    const dx = e.changedTouches[0].clientX - startX
    if (dx > 40) prev()
    else if (dx < -40) next()
    setPaused(false)
  }
  const onKeyDown = (e) => {
    if (e.key === 'ArrowLeft') prev()
    else if (e.key === 'ArrowRight') next()
  }

  return (
    <section className="max-w-6xl mx-auto px-4 mt-10">
      <h3 className="text-xl font-semibold mb-3">آراء العملاء</h3>
      <div
        className="relative overflow-hidden rounded-2xl bg-white dark:bg-gray-800 shadow"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        onKeyDown={onKeyDown}
        tabIndex={0}
        role="region"
        aria-label="Testimonials"
      >
        <div className="flex transition-transform duration-700" style={{ transform: `translateX(-${index * 100}%)`, width: `${pages.length * 100}%` }}>
          {pages.map((page, pi) => (
            <div key={pi} className="w-full shrink-0">
              <div className="grid grid-cols-1 md:grid-cols-2">
                {page.map((it, i) => (
                  <div key={i} className="p-6">
                    <div className="h-full rounded-xl border dark:border-gray-700 p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="h-8 w-8 rounded-full bg-gradient-to-br from-brand-300 to-brand-600"></div>
                        <div className="font-medium">{it.name}</div>
                      </div>
                      <p className="text-gray-700 dark:text-gray-300">{it.text}</p>
                      <div className="mt-2 text-yellow-500">{'★'.repeat(it.rating)}{'☆'.repeat(5 - it.rating)}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <button aria-label="Prev" onClick={prev} className="absolute left-2 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full bg-white/70 dark:bg-gray-700/70 backdrop-blur hover:bg-white text-gray-700 dark:text-white shadow">‹</button>
        <button aria-label="Next" onClick={next} className="absolute right-2 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full bg-white/70 dark:bg-gray-700/70 backdrop-blur hover:bg-white text-gray-700 dark:text-white shadow">›</button>
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2">
          {pages.map((_, i) => (
            <button key={i} aria-label={`Go to slide ${i+1}`} onClick={() => setIndex(i)} className={`h-2.5 w-2.5 rounded-full ${index===i? 'bg-brand-600' : 'bg-gray-300 dark:bg-gray-600'}`}></button>
          ))}
        </div>
      </div>
    </section>
  )
}