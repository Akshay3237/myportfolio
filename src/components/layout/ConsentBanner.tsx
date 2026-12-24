import { useEffect, useState } from 'react'
import { analyticsConfigured, getConsent, loadAnalytics, setConsent } from '../../utils/analytics'

/** Shown only when analytics is configured (VITE_GA_ID) and the visitor hasn't chosen yet. */
export default function ConsentBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!analyticsConfigured()) return
    const c = getConsent()
    if (c === 'granted') loadAnalytics()
    else if (c === null) setVisible(true)
  }, [])

  if (!visible) return null
  const choose = (v: 'granted' | 'denied') => {
    setConsent(v)
    setVisible(false)
  }
  return (
    <div role="region" aria-label="Analytics consent" className="fixed inset-x-3 bottom-3 z-[60] sm:inset-x-auto sm:right-5 sm:bottom-5 sm:max-w-sm">
      <div className="glass rounded-2xl p-5 text-sm text-slate-300 shadow-2xl">
        <p>I use privacy-friendly analytics (anonymized IP) to understand which pages are useful. Allow analytics cookies?</p>
        <div className="mt-4 flex gap-2">
          <button className="rounded-lg bg-white px-4 py-2 font-semibold text-ink-950" onClick={() => choose('granted')}>Allow</button>
          <button className="rounded-lg border border-white/15 px-4 py-2 text-slate-200" onClick={() => choose('denied')}>Decline</button>
        </div>
      </div>
    </div>
  )
}
