import { ANALYTICS } from '../config/site'

/**
 * Analítica opcional. Si los IDs están vacíos (por defecto) no se inyecta ningún script
 * y trackEvent() es un no-op silencioso.
 */
type EventName =
  | 'click_donde_comprar'
  | 'click_ficha_tecnica'
  | 'click_contacto'
  | 'play_video_lanzamiento'
  | 'play_video_aplicacion'

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
    fbq?: (...args: unknown[]) => void
  }
}

let initialized = false

export function initAnalytics(): void {
  if (initialized || typeof window === 'undefined') return
  initialized = true

  const { GA_MEASUREMENT_ID, META_PIXEL_ID } = ANALYTICS

  if (GA_MEASUREMENT_ID) {
    const s = document.createElement('script')
    s.async = true
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_MEASUREMENT_ID)}`
    document.head.appendChild(s)
    window.dataLayer = window.dataLayer || []
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer!.push(args)
    }
    window.gtag('js', new Date())
    window.gtag('config', GA_MEASUREMENT_ID, { anonymize_ip: true })
  }

  if (META_PIXEL_ID) {
    const s = document.createElement('script')
    s.async = true
    s.src = 'https://connect.facebook.net/en_US/fbevents.js'
    s.onload = () => {
      window.fbq?.('init', META_PIXEL_ID)
      window.fbq?.('track', 'PageView')
    }
    // Cola mínima para que fbq exista antes de que cargue el script (patrón oficial del pixel).
    if (!window.fbq) {
      const queue: unknown[][] = []
      const stub = (...args: unknown[]) => {
        queue.push(args)
      }
      Object.assign(stub, { queue, loaded: false, version: '2.0' })
      window.fbq = stub
    }
    document.head.appendChild(s)
  }
}

export function trackEvent(name: EventName, params: Record<string, string | number> = {}): void {
  if (typeof window === 'undefined') return
  if (ANALYTICS.GA_MEASUREMENT_ID && window.gtag) window.gtag('event', name, params)
  if (ANALYTICS.META_PIXEL_ID && window.fbq) window.fbq('trackCustom', name, params)
}
