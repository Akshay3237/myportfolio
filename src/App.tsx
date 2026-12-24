import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router'
import Layout from './components/layout/Layout'
import HomePage from './pages/Home/HomePage'

// Home is eager (landing page); other pages load on demand.
const ServicesPage = lazy(() => import('./pages/Services/ServicesPage'))
const ProjectsPage = lazy(() => import('./pages/Projects/ProjectsPage'))
const ProjectDetailPage = lazy(() => import('./pages/Projects/ProjectDetailPage'))
const ExperiencePage = lazy(() => import('./pages/Experience/ExperiencePage'))
const FiverrPage = lazy(() => import('./pages/Fiverr/FiverrPage'))
const ContactPage = lazy(() => import('./pages/Contact/ContactPage'))
const NotFoundPage = lazy(() => import('./pages/NotFound/NotFoundPage'))

const PageFallback = () => <div className="min-h-[70vh]" aria-busy="true" />

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="services" element={<Suspense fallback={<PageFallback />}><ServicesPage /></Suspense>} />
        <Route path="projects" element={<Suspense fallback={<PageFallback />}><ProjectsPage /></Suspense>} />
        <Route path="projects/:slug" element={<Suspense fallback={<PageFallback />}><ProjectDetailPage /></Suspense>} />
        <Route path="experience" element={<Suspense fallback={<PageFallback />}><ExperiencePage /></Suspense>} />
        <Route path="fiverr" element={<Suspense fallback={<PageFallback />}><FiverrPage /></Suspense>} />
        <Route path="contact" element={<Suspense fallback={<PageFallback />}><ContactPage /></Suspense>} />
        <Route path="*" element={<Suspense fallback={<PageFallback />}><NotFoundPage /></Suspense>} />
      </Route>
    </Routes>
  )
}
