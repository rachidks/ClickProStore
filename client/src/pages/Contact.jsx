import i18next from '../i18n'

export default function Contact() {
  return (
    <div className="max-w-6xl mx-auto px-4 mt-6">
      <div className="rounded-2xl bg-white dark:bg-gray-800 p-6 shadow">
        <h2 className="text-xl font-semibold mb-2">{i18next.language==='en'?'Contact':'اتصال'}</h2>
        <p>WhatsApp: +212 693 040 511</p>
        <p>Email: support@clickpro.store</p>
      </div>
    </div>
  )
}