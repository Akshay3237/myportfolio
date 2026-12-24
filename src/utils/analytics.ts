/**
 * Optional, consent-based Google Analytics 4.
 * Disabled unless VITE_GA_ID is set at build time AND the visitor accepts the banner.
 * No cookies or scripts are loaded before consent.
 */

const GA_ID = import.meta.env.VITE_GA_ID as string | undefined
const CONSENT_KEY = 'analytics-consent'

type Gtag = (...args: unknown[]) => void
declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: Gtag
  }
}

export const analyticsConfigured = () => Boolean(GA_ID && /^G-[A-Z0-9]+$/.test(GA_ID))

export const getConsent = (): 'granted' | 'denied' | null => {
  try {
    const v = localStorage.getItem(CONSENT_KEY)
    return v === 'granted' || v === 'denied' ? v : null
  } catch {
    return null
  }
}

export const setConsent = (value: 'granted' | 'denied') => {
  try {
    localStorage.setItem(CONSENT_KEY, value)
  } catch {
    /* storage unavailable: consent applies to this visit only */
  }
  if (value === 'granted') loadAnalytics()
}

let loaded = false
export const loadAnalytics = () => {
  if (loaded || !analyticsConfigured() || getConsent() !== 'granted') return
  loaded = true
  const s = document.createElement('script')
  s.async = true
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`
  document.head.appendChild(s)
  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments)
  }
  window.gtag('js', new Date())
  window.gtag('config', GA_ID, { anonymize_ip: true, send_page_view: false })
}

export const trackPageView = (path: string, title: string) => {
  if (!loaded || !window.gtag) return
  window.gtag('event', 'page_view', { page_path: path, page_title: title })
}

/** Conversion events (contact clicks, Fiverr clicks). No personal data is sent. */
export const trackEvent = (name: string, params: Record<string, string> = {}) => {
  if (!loaded || !window.gtag) return
  window.gtag('event', name, params)
}
