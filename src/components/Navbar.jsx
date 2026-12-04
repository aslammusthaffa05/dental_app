import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { LayoutDashboard, LogOut, ShoppingCart, User } from 'lucide-react'
import Logo from './Logo'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Services' },
  { to: '/pricing', label: 'Pricing' },
  { to: '/testimonials', label: 'Testimonials' },
  { to: '/shop', label: 'Shop' },
  { to: '/contact', label: 'Contact Us' },
]

export default function Navbar({ solid = false }) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { user, isAdmin, panelPath, panelLabel, logout } = useAuth()
  const { count } = useCart()
  const navigate = useNavigate()
  const { pathname } = useLocation()

  // the admin does not see the shop or the cart
  const visibleLinks = isAdmin ? links.filter((l) => l.to !== '/shop') : links

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 50)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // close the mobile menu when the page changes
  useEffect(() => setOpen(false), [pathname])

  // lock page scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const handleLogout = () => {
    logout()
    setOpen(false)
    navigate('/')
  }

  // const filled = solid || isScrolled
  const filled = true

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-[100] transition-all duration-700 ease-out ${
        filled ? 'border-b border-border bg-background/90 shadow-sm backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto max-w-[1800px] px-6 md:px-12 lg:px-10 xl:px-20">
        <div className="flex h-20 items-center justify-between gap-4 md:h-24">
          <Logo />

          <nav className="hidden items-center gap-4 whitespace-nowrap lg:flex xl:gap-6" aria-label="Main">
            {visibleLinks.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.end}
                className={({ isActive }) =>
                  `group relative text-[11px] uppercase tracking-[0.1em] transition-colors duration-300 hover:text-foreground xl:text-sm xl:tracking-[0.15em] ${
                    isActive ? 'text-foreground' : 'text-muted-foreground'
                  }`
                }
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-accent transition-all duration-300 group-hover:w-full" />
              </NavLink>
            ))}
          </nav>

          <div className="hidden shrink-0 items-center gap-2 whitespace-nowrap lg:flex xl:gap-3">
            {!isAdmin && (
              <Link to="/cart" className="relative flex h-11 w-11 items-center justify-center text-foreground hover:text-accent" aria-label={`Cart, ${count} items`}>
                <ShoppingCart size={20} strokeWidth={1.5} />
                {count > 0 && (
                  <span className="absolute right-0 top-0 flex h-5 min-w-5 items-center justify-center rounded-full bg-coral-500 px-1 text-[11px] font-bold text-white">
                    {count}
                  </span>
                )}
              </Link>
            )}

            {user ? (
              <>
                {isAdmin ? (
                  <Link to={panelPath} className="btn-primary btn-sm"><LayoutDashboard size={14} /> {panelLabel}</Link>
                ) : (
                  <Link to="/orders" className="btn-outline btn-sm"><User size={14} /> My orders</Link>
                )}
                <button onClick={handleLogout} className="btn-ghost btn-sm" aria-label="Log out"><LogOut size={14} /></button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn-ghost btn-sm">Log in</Link>
                <Link to="/register" className="btn-outline btn-sm">Sign up</Link>
              </>
            )}

            <Link
              to="/contact"
              className="hidden items-center gap-2 bg-primary px-6 py-3 text-sm uppercase tracking-[0.1em] text-primary-foreground transition-all duration-300 hover:bg-brand-700 xl:inline-flex"
            >
              <span>Book Appointment</span>
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>

          <div className="flex items-center gap-1 lg:hidden">
            {!isAdmin && (
              <Link to="/cart" className="relative flex h-11 w-11 items-center justify-center text-foreground" aria-label={`Cart, ${count} items`}>
                <ShoppingCart size={20} strokeWidth={1.5} />
                {count > 0 && (
                  <span className="absolute right-0 top-0 flex h-5 min-w-5 items-center justify-center rounded-full bg-coral-500 px-1 text-[11px] font-bold text-white">
                    {count}
                  </span>
                )}
              </Link>
            )}
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="relative flex h-11 w-11 items-center justify-center bg-background/70 backdrop-blur-sm"
              aria-label="Toggle menu"
              aria-expanded={open}
            >
              <div className="flex flex-col gap-1.5">
                <span className={`h-px w-6 bg-foreground transition-all duration-300 ${open ? 'translate-y-[4px] rotate-45' : ''}`} />
                <span className={`h-px w-6 bg-foreground transition-all duration-300 ${open ? '-translate-y-[3px] -rotate-45' : ''}`} />
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* mobile menu: dark overlay + slide-in panel */}
      <button
        type="button"
        aria-label="Close menu"
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-[110] bg-black/50 transition-opacity duration-500 ease-out lg:hidden ${
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />
      <aside
        className={`fixed right-0 top-0 z-[120] h-[100dvh] w-[min(80vw,320px)] min-w-[280px] overflow-y-auto bg-background p-6 shadow-2xl transition-transform duration-500 ease-out lg:hidden ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
        aria-hidden={!open}
      >
        <div className="mb-8 flex items-center justify-between gap-4">
          <Link to="/" className="font-serif text-xl font-light tracking-[0.16em] text-foreground">METRO DENTAL</Link>
          <button type="button" onClick={() => setOpen(false)} className="flex h-11 w-11 items-center justify-center text-3xl leading-none text-foreground" aria-label="Close menu">
            &times;
          </button>
        </div>

        <nav className="flex flex-col" aria-label="Mobile">
          {visibleLinks.map((l, index) => (
            <Link
              key={l.to}
              to={l.to}
              className="border-b border-border py-3 font-serif text-lg tracking-[0.1em] text-foreground transition-colors duration-300 hover:text-accent"
              style={{
                transform: open ? 'translateY(0)' : 'translateY(20px)',
                opacity: open ? 1 : 0,
                transition: `all 0.5s ease-out ${open ? index * 50 : 0}ms`,
              }}
            >
              {l.label}
            </Link>
          ))}

          <div className="mt-4 flex flex-wrap gap-2">
            {user ? (
              <>
                {isAdmin ? (
                  <Link to={panelPath} className="btn-primary btn-sm">{panelLabel}</Link>
                ) : (
                  <Link to="/orders" className="btn-outline btn-sm">My orders</Link>
                )}
                <button onClick={handleLogout} className="btn-ghost btn-sm">Log out</button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn-outline btn-sm">Log in</Link>
                <Link to="/register" className="btn-primary btn-sm">Sign up</Link>
              </>
            )}
          </div>

          <Link
            to="/contact"
            className="mt-3 inline-flex min-h-11 items-center justify-center bg-primary px-8 py-4 text-sm uppercase tracking-[0.1em] text-primary-foreground"
          >
            Book Appointment
          </Link>
        </nav>
      </aside>
    </header>
  )
}
