import i18next from 'i18next'

const resources = {
  en: {
    translation: {
      home: 'Home',
      products: 'Products',
      categories: 'Categories',
      offers: 'Offers',
      contact: 'Contact',
      buy_whatsapp: 'Buy via WhatsApp',
      search_placeholder: 'Search services…',
      price: 'Price',
      mad: 'MAD',
      login: 'Admin Login',
      logout: 'Logout'
    }
  },
  ar: {
    translation: {
      home: 'الرئيسية',
      products: 'المنتجات',
      categories: 'الفئات',
      offers: 'العروض',
      contact: 'اتصال',
      buy_whatsapp: 'الشراء عبر واتساب',
      search_placeholder: 'ابحث عن الخدمات…',
      price: 'الثمن',
      mad: 'درهم',
      login: 'دخول الإدارة',
      logout: 'خروج'
    }
  }
}

const lang = localStorage.getItem('lang') || import.meta.env.VITE_DEFAULT_LANG || 'ar'

i18next.init({ resources, lng: lang, fallbackLng: 'ar' })

export default i18next