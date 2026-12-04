import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import FloatingWhatsapp from './FloatingWhatsapp'

// Pages that start with their own full-width hero (they add their own top padding,
// and the header floats transparent over them like on the Metro website)
const HERO_PAGES = ['/', '/about', '/services', '/pricing', '/testimonials', '/contact']

export default function Layout() {
  const { pathname, hash } = useLocation()
  const hasHero = HERO_PAGES.includes(pathname)

  // new page -> top; link with #section -> scroll to that section
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar solid={!hasHero} />
      {/* the header is fixed, so shop / cart / login / admin pages need room under it */}
      <main className={`flex-1 ${hasHero ? '' : 'pt-20 md:pt-24'}`}>
        <Outlet />
      </main>
      <Footer />
      <FloatingWhatsapp />
    </div>
  )
}
