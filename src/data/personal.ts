/**
 * Personal details, social profiles and site-wide settings.
 * Edit this file to update contact info, availability and branding — no component changes needed.
 */

export const personal = {
  name: 'Akshay R. Gohel',
  shortName: 'Akshay Gohel',
  title: 'Full-Stack Software Engineer | Freelance Developer',
  location: 'Nadiad, Gujarat, India',
  remoteNote: 'Based in India · Working remotely with clients in the US and worldwide',
  experience: 'About 1 year of professional experience',
  experienceYears: '1',
  tagline: 'Engineering Digital Products That Drive Business Growth.',
  heroHeadline: 'Building Digital Products That Move Businesses Forward.',
  heroIntro:
    "I'm Akshay Gohel, a Full-Stack Software Engineer helping startups and businesses transform ideas into scalable web applications, mobile experiences, and reliable backend systems.",

  /**
   * Availability badge shown in the hero. Set `show: false` to hide it,
   * or change `label` whenever your capacity changes.
   */
  availability: {
    show: true,
    status: 'open' as 'open' | 'limited' | 'closed',
    label: 'Open to new freelance projects',
  },

  contact: {
    email: 'akshaygohel364@gmail.com',
    phoneDisplay: '+91 63525 23855',
    phoneE164: '+916352523855',
    whatsappNumber: '916352523855',
  },

  social: {
    github: 'https://github.com/akshay3237',
    linkedin: 'https://www.linkedin.com/in/akshay-gohel-bb1b21211',
    /** Your public Fiverr profile URL. Leave empty until you add it. */
    fiverrProfile: '',
  },

  /** Canonical site URL (no trailing slash). Change if you deploy to a project repo or a custom domain. */
  siteUrl: 'https://akshay3237.github.io',

  education: {
    degree: 'B.Tech in Computer Engineering',
    school: 'Dharmsinh Desai University',
    city: 'Nadiad, Gujarat',
    years: '2022 – 2026',
    cpi: '8.94 / 10',
  },
} as const

export const whatsappLink = (text?: string) =>
  `https://wa.me/${personal.contact.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ''}`

export const mailtoLink = (subject?: string, body?: string) => {
  const params = new URLSearchParams()
  if (subject) params.set('subject', subject)
  if (body) params.set('body', body)
  // URLSearchParams encodes spaces as "+", which mail clients show literally.
  const qs = params.toString().replace(/\+/g, '%20')
  return `mailto:${personal.contact.email}${qs ? `?${qs}` : ''}`
}
