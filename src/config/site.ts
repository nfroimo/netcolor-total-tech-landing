/**
 * Configuración central de la landing.
 * Acá se cambian links, teléfono, email, redes y los IDs de analítica.
 * Fuentes: ficha técnica Total Tech + web oficial (elcoati.com.ar / netcolor.com.ar).
 */

export const SITE = {
  /** URL canónica de publicación */
  canonical: 'https://elcoati.com.ar/totaltech/',
  brand: 'Netcolor',
  productName: 'Total Tech',
  productSubtitle: 'Membrana Impermeable Atérmica',
  title: 'Total Tech — Membrana Impermeable Atérmica | Netcolor',
  description:
    'Total Tech de Netcolor: membrana impermeable atérmica para techos y muros. Más fresco en verano, más cálido en invierno. Barrera solar, ahorro de energía y confort térmico todo el año.',
} as const

export const LINKS = {
  /** CTA principal: buscador oficial de puntos de venta Netcolor */
  dondeComprar: 'https://elcoati.com.ar/donde-comprar/',
  /** Página de contacto institucional */
  contacto: 'https://elcoati.com.ar/contacto/',
  /** Web oficial de la marca (redirige a elcoati.com.ar) */
  webNetcolor: 'https://www.netcolor.com.ar/',
  /** Ficha técnica oficial (copiada sin modificaciones a public/assets/documents) */
  fichaTecnica: 'assets/documents/total-tech-ficha-tecnica.pdf',
} as const

export const CONTACT = {
  email: 'info@elcoati.com.ar',
  /** Teléfono verificado en la web oficial y en la ficha técnica */
  phoneDisplay: '+54 2320 47-0328',
  phoneHref: 'tel:+542320470328',
  address: 'Davobe 1887 · Ruta 8, Km. 42.7 · Del Viso, Buenos Aires',
} as const

export const SOCIAL = [
  { name: 'Instagram', href: 'https://www.instagram.com/netcolorpinturas/' },
  { name: 'Facebook', href: 'https://www.facebook.com/netcolorpinturas' },
  { name: 'YouTube', href: 'https://www.youtube.com/channel/UC3UxXimXIyY-xyizIW5W7jg' },
] as const

/**
 * Analítica: dejar vacío para NO cargar ningún script.
 * GA4  → 'G-XXXXXXXXXX'
 * Meta → '1234567890'
 */
export const ANALYTICS = {
  GA_MEASUREMENT_ID: '',
  META_PIXEL_ID: '',
} as const

export const NAV = [
  { id: 'tecnologia', label: 'Tecnología' },
  { id: 'beneficios', label: 'Beneficios' },
  { id: 'aplicacion', label: 'Aplicación' },
  { id: 'superficies', label: 'Superficies' },
  { id: 'ficha-tecnica', label: 'Ficha técnica' },
] as const
