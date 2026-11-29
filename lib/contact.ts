/** Sales contact shown across the site. WhatsApp goes to Hugo, who handles every lead. */
export const WHATSAPP_NUMBER = '529997001750'
export const WHATSAPP_DISPLAY = '999 700 1750'
export const SALES_EMAIL = 'ventas@fireflyvolts.com'

export function whatsappLink(text?: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}${text ? `?text=${encodeURIComponent(text)}` : ''}`
}
