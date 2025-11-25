import { Link, NavLink, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { useState, useEffect } from 'react'
import i18next from '../i18n'

export default function Header() {
  const [lang, setLang] = useState(i18next.language)
  const [dark, setDark] = useState(localStorage.getItem('dark') === '1')
  const location = useLocation()
  const navigate = useNavigate()
  const [sp] = useSearchParams()
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('dark', dark ? '1' : '0')
  }, [dark])
  const setLanguage = (l) => {
    i18next.changeLanguage(l)
    localStorage.setItem('lang', l)
    setLang(l)
  }
  const envLogo = import.meta.env.VITE_LOGO_URL
  const logoUrl = envLogo || (typeof window !== 'undefined' ? localStorage.getItem('logoUrl') : null)
  const siteName = import.meta.env.VITE_SITE_NAME || 'ClickPro'
  const [term, setTerm] = useState(sp.get('q') || '')
  const submitSearch = (e) => {
    e.preventDefault()
    const q = term.trim()
    navigate(q ? `/products?q=${encodeURIComponent(q)}` : '/products')
  }
  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-white/70 dark:bg-gray-900/70 border-b">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          {logoUrl ? (
            <img src={logoUrl} alt="Click Pro" className="h-9 w-9 rounded-xl object-contain" />
          ) : (
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-brand-400 to-brand-600"></div>
          )}
          <span className="font-semibold text-brand-700 dark:text-brand-300">{siteName}</span>
        </Link>
        <form onSubmit={submitSearch} className="hidden md:flex flex-1 mx-6">
          <div className="flex-1 relative">
            <input value={term} onChange={(e)=>setTerm(e.target.value)} placeholder={i18next.t('search_placeholder')} className="w-full px-4 py-2 rounded-full border bg-white/70 dark:bg-gray-900/70 backdrop-blur" />
            <button type="submit" className="absolute right-1 top-1/2 -translate-y-1/2 px-3 py-1 rounded-full bg-brand-600 text-white">Search</button>
          </div>
        </form>
        <nav className="flex items-center gap-5">
          <NavLink to="/" className={({isActive})=> isActive? 'text-brand-600' : 'text-gray-700 dark:text-gray-200 hover:text-brand-600 transition'}>{i18next.t('home')}</NavLink>
          <NavLink to="/products" className={({isActive})=> isActive? 'text-brand-600' : 'text-gray-700 dark:text-gray-200 hover:text-brand-600 transition'}>{i18next.t('products')}</NavLink>
          <NavLink to="/categories" className={({isActive})=> isActive? 'text-brand-600' : 'text-gray-700 dark:text-gray-200 hover:text-brand-600 transition'}>{i18next.t('categories')}</NavLink>
          <NavLink to="/offers" className={({isActive})=> isActive? 'text-brand-600' : 'text-gray-700 dark:text-gray-200 hover:text-brand-600 transition'}>{i18next.t('offers')}</NavLink>
          <NavLink to="/contact" className={({isActive})=> isActive? 'text-brand-600' : 'text-gray-700 dark:text-gray-200 hover:text-brand-600 transition'}>{i18next.t('contact')}</NavLink>
          <Link to="/admin" className="px-3 py-1 rounded-lg bg-brand-600 text-white">Admin</Link>
          <div className="flex items-center gap-2">
            <button aria-pressed={lang==='ar'} onClick={() => setLanguage('ar')} className={`px-2 py-1 rounded transition ${lang==='ar'?'bg-brand-600 text-white':'bg-gray-200 hover:bg-gray-300'}`}>AR</button>
            <button aria-pressed={lang==='en'} onClick={() => setLanguage('en')} className={`px-2 py-1 rounded transition ${lang==='en'?'bg-brand-600 text-white':'bg-gray-200 hover:bg-gray-300'}`}>EN</button>
            <button aria-pressed={dark} onClick={() => setDark(!dark)} className="px-2 py-1 rounded bg-gray-200 hover:bg-gray-300 transition">{dark?'Light':'Dark'}</button>
          </div>
        </nav>
      </div>
    </header>
  )
}