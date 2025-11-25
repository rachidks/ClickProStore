export function buildWhatsAppMessage({ lang = 'ar', productName, priceMAD, quantity = 1 }) {
  if (lang === 'en') {
    return `Hello, I want to buy this service:\nProduct: ${productName}\nPrice: ${priceMAD} MAD\nQuantity: ${quantity}\n\nThanks`
  }
  return `سلام، بغيت نشري هاد الخدمة:\nProduct: ${productName}\nPrice: ${priceMAD} MAD\nQuantity: ${quantity}\n\nشكراً`
}

export function buildWhatsAppLink(message, phone = '212693040511') {
  const encoded = encodeURIComponent(message)
  return `https://wa.me/${phone}?text=${encoded}`
}