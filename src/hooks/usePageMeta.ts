import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { personal } from '../data/personal'
import { trackPageView } from '../utils/analytics'

const setMeta = (selector: string, attr: string, value: string) => {
  document.querySelector(selector)?.setAttribute(attr, value)
}

/** Keeps title, description, canonical and OG tags in sync on client-side navigation. */
export function usePageMeta(title: string, description: string) {
  const { pathname } = useLocation()
  useEffect(() => {
    document.title = title
    const url = `${personal.siteUrl}${import.meta.env.BASE_URL}${pathname.replace(/^\/|\/$/g, '')}${pathname === '/' ? '' : '/'}`
    setMeta('meta[name="description"]', 'content', description)
    setMeta('meta[property="og:title"]', 'content', title)
    setMeta('meta[property="og:description"]', 'content', description)
    setMeta('meta[property="og:url"]', 'content', url)
    setMeta('meta[name="twitter:title"]', 'content', title)
    setMeta('meta[name="twitter:description"]', 'content', description)
    setMeta('link[rel="canonical"]', 'href', url)
    trackPageView(pathname, title)
  }, [title, description, pathname])
}
