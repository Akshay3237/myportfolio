import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import Navbar from '../navigation/Navbar'
import Footer from './Footer'
import ConsentBanner from './ConsentBanner'
import { WhatsAppIcon } from '../common/BrandIcons'
import { whatsappLink } from '../../data/personal'
import { trackEvent } from '../../utils/analytics'

function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      // Wait for lazy pages to render before scrolling to an anchor.
      const id = decodeURIComponent(hash.slice(1))
      let tries = 0
      const tick = () => {
        const el = document.getElementById(id)
        if (el) el.scrollIntoView({ block: 'start' })
        else if (tries++ < 20) setTimeout(tick, 50)
      }
      tick()
    } else {
      window.scrollTo(0, 0)
    }
  }, [pathname, hash])
  return null
}

export default function Layout() {
  const { pathname } = useLocation()
  return (
    <>
      <ScrollManager />
      <Navbar />
      <main id="main" tabIndex={-1} className="outline-none">
        <Outlet />
      </main>
      <Footer />
      {pathname !== '/contact' && (
        <a
          href={whatsappLink('Hi Akshay, I found your portfolio and would like to discuss a project.')}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          onClick={() => trackEvent('contact_click', { channel: 'whatsapp_float' })}
          className="fixed right-4 bottom-4 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-ink-950 shadow-[0_10px_30px_-8px_rgba(37,211,102,0.8)] transition hover:scale-105 sm:right-6 sm:bottom-6"
        >
          <WhatsAppIcon size={28} />
        </a>
      )}
      <ConsentBanner />
    </>
  )
}
