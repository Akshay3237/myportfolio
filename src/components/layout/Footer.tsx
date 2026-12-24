import { Link } from 'react-router'
import { Mail, MapPin, Phone } from 'lucide-react'
import { personal, whatsappLink, mailtoLink } from '../../data/personal'
import { GitHubIcon, LinkedInIcon, WhatsAppIcon } from '../common/BrandIcons'
import { navItems } from '../navigation/Navbar'

export default function Footer() {
  const year = new Date().getFullYear()
  const socials = [
    { href: personal.social.github, label: 'GitHub', Icon: GitHubIcon },
    { href: personal.social.linkedin, label: 'LinkedIn', Icon: LinkedInIcon },
    { href: whatsappLink(), label: 'WhatsApp', Icon: WhatsAppIcon },
  ]
  return (
    <footer className="relative border-t border-white/[0.06] bg-ink-950">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent" aria-hidden />
      <div className="container-x grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-display text-xl font-semibold text-white">{personal.shortName}</p>
          <p className="mt-2 text-sm text-slate-400">{personal.title}</p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-500">{personal.tagline}</p>
          <div className="mt-6 flex gap-2">
            {socials.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 text-slate-300 transition hover:border-cyan-300/40 hover:text-white"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>
        <nav aria-label="Footer">
          <p className="eyebrow mb-4">Explore</p>
          <ul className="space-y-2.5 text-sm">
            {[...navItems, { to: '/contact', label: 'Contact' }].map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="text-slate-400 transition hover:text-white">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="eyebrow mb-4">Contact</p>
          <ul className="space-y-3 text-sm text-slate-400">
            <li>
              <a href={mailtoLink()} className="inline-flex items-center gap-2 transition hover:text-white">
                <Mail size={16} /> {personal.contact.email}
              </a>
            </li>
            <li>
              <a href={`tel:${personal.contact.phoneE164}`} className="inline-flex items-center gap-2 transition hover:text-white">
                <Phone size={16} /> {personal.contact.phoneDisplay}
              </a>
            </li>
            <li className="inline-flex items-start gap-2">
              <MapPin size={16} className="mt-0.5 shrink-0" /> {personal.location} · Remote worldwide
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/[0.06]">
        <div className="container-x flex flex-col gap-2 py-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {personal.name}. All rights reserved.</p>
          <p>Built with React, TypeScript & Three.js</p>
        </div>
      </div>
    </footer>
  )
}
