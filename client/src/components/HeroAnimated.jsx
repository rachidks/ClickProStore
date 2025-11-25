import i18next from '../i18n'

export default function HeroAnimated() {
  const chips = [
    { labelEn: 'Canva Pro', labelAr: 'كانفا برو', color: 'bg-brand-600' },
    { labelEn: 'Netflix', labelAr: 'نتفلكس', color: 'bg-red-600' },
    { labelEn: 'ChatGPT', labelAr: 'شات جي بي تي', color: 'bg-emerald-600' },
    { labelEn: 'Followers', labelAr: 'متابعين', color: 'bg-purple-600' }
  ]
  const lang = i18next.language
  return (
    <div className="absolute inset-0 pointer-events-none">
      <div className="absolute -top-6 -left-6 h-40 w-40 rounded-full bg-brand-400/30 blur-2xl animate-pulse"></div>
      <div className="absolute -bottom-10 -right-10 h-48 w-48 rounded-full bg-purple-400/30 blur-2xl animate-pulse"></div>
      <div className="absolute inset-0 flex items-center justify-end md:justify-center">
        <div className="flex flex-col md:flex-row gap-3 md:gap-4 mr-4 md:mr-0">
          {chips.map((c, i) => (
            <span key={i} className={`inline-flex items-center gap-2 px-3 py-2 rounded-full text-sm text-white ${c.color} shadow-lg animate-bounce`}
                  style={{ animationDelay: `${i*0.2}s` }}>
              <span className="h-2 w-2 rounded-full bg-white/80"></span>
              {lang==='en' ? c.labelEn : c.labelAr}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}