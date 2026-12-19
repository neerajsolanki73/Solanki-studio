import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { ChevronDown, Menu, UserRound, X } from 'lucide-react'
import Button from '@/components/common/Button'
import Logo from '@/components/layout/Logo'
import ThemeToggle from '@/components/common/ThemeToggle'
import WhatsAppIcon from '@/components/common/WhatsAppIcon'
import { useAuth } from '@/context/AuthContext'
import { categories } from '@/data/projects'
import { navLinks, site, whatsappLink } from '@/data/site'
import { useScrollLock } from '@/hooks/useScrollLock'
import { usePublished } from '@/utils/store'

const ease = [0.22, 1, 0.36, 1]
const projectMenu = [{ label: 'All projects', to: '/projects' }, ...categories.map((c) => ({ label: c, to: `/projects?category=${encodeURIComponent(c)}` }))]

/** Desktop link. With `items`, it opens a submenu on hover, or from the arrow button. */
function NavItem({ link, items }) {
  const [open, setOpen] = useState(false)
  return (
    <div
      className="relative flex items-center"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
      onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
    >
      <NavLink to={link.to} end={link.to === '/'} onClick={() => setOpen(false)} className={({ isActive }) => `group relative py-2.5 text-[0.9375rem] transition-colors duration-300 hover:text-gold ${isActive ? 'text-gold' : ''}`}>
        {({ isActive }) => (
          <>
            {link.label}
            <span className={`absolute inset-x-0 bottom-0.5 h-0.5 origin-left bg-gold transition-transform duration-500 ease-studio group-hover:scale-x-100 ${isActive ? 'scale-x-100' : 'scale-x-0'}`} />
          </>
        )}
      </NavLink>
      {items && (
        <>
          <button type="button" aria-label={`${link.label} menu`} aria-expanded={open} onClick={() => setOpen((v) => !v)} className="grid h-10 w-6 place-items-center">
            <ChevronDown className={`size-3.5 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} strokeWidth={2} />
          </button>
          <AnimatePresence>
            {open && (
              <motion.ul
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.25, ease }}
                className="absolute top-full -left-5 min-w-64 rounded-lg border border-gold/25 bg-brown py-2.5 text-ivory shadow-[0_18px_50px_rgb(23_21_18/0.45)]"
              >
                {items.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} onClick={() => setOpen(false)} className="block px-5 py-2.5 text-[0.9375rem] whitespace-nowrap transition-colors hover:bg-ivory/8 hover:text-gold focus-visible:-outline-offset-2">{item.label}</Link>
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </>
      )}
    </div>
  )
}

export default function Navbar() {
  const { pathname } = useLocation()
  const { user } = useAuth()
  const services = usePublished('services')
  const [open, setOpen] = useState(false)
  const [atTop, setAtTop] = useState(true)
  const { scrollY } = useScroll()
  const toggleRef = useRef(null)
  useMotionValueEvent(scrollY, 'change', (y) => setAtTop(y < 40))

  const submenus = { '/projects': projectMenu, '/services': services.map((s) => ({ label: s.title, to: `/services#${s.slug}` })) }
  const account = user ? { label: user.role === 'admin' ? 'Admin dashboard' : 'Client dashboard', to: user.role === 'admin' ? '/admin' : '/account' } : { label: 'Client login', to: '/login' }

  useScrollLock(open)
  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      toggleRef.current?.focus()
    }
    const wide = window.matchMedia('(min-width: 80rem)')
    const onWide = (e) => e.matches && setOpen(false)
    window.addEventListener('keydown', onKey)
    wide.addEventListener('change', onWide)
    return () => {
      window.removeEventListener('keydown', onKey)
      wide.removeEventListener('change', onWide)
    }
  }, [open])

  return (
    <>
      <header className={`on-dark fixed inset-x-0 top-0 z-50 text-ivory transition-[background-color,box-shadow] duration-500 ${atTop && !open ? '' : 'bg-charcoal/95 shadow-[0_1px_0_rgb(201_165_107/0.25)] backdrop-blur-sm'}`}>
        <div className={`shell flex items-center justify-between gap-6 transition-[height] duration-500 ${atTop ? 'h-22' : 'h-18'}`}>
          <Link to="/" aria-label="SOLANKI Studio, home"><Logo /></Link>

          <nav aria-label="Main" className="hidden items-center gap-6 xl:flex 2xl:gap-9">
            {navLinks.map((link) => <NavItem key={link.to} link={link} items={submenus[link.to]} />)}
          </nav>

          <div className="flex items-center gap-1 sm:gap-3">
            <ThemeToggle className="max-[22rem]:hidden" />
            <Link to={account.to} aria-label={account.label} title={account.label} className="hidden size-11 place-items-center transition-colors hover:text-gold sm:grid"><UserRound className="size-5" strokeWidth={1.6} /></Link>
            <Button to="/booking" size="sm" arrow className="!hidden md:!inline-flex">Book a Consultation</Button>
            <button ref={toggleRef} type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} className="-mr-3 grid size-12 place-items-center xl:hidden">
              {open ? <X strokeWidth={1.4} /> : <Menu strokeWidth={1.4} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 0.6, ease }}
            className="on-dark fixed inset-0 z-40 flex flex-col justify-between gap-8 overflow-y-auto bg-charcoal px-5 pt-26 pb-8 text-ivory md:px-9 xl:hidden"
          >
            <nav aria-label="Mobile">
              {navLinks.map((link, i) => (
                <motion.div key={link.to} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease, delay: 0.12 + i * 0.04 }} className="border-b border-ivory/15">
                  <NavLink to={link.to} end={link.to === '/'} onClick={() => setOpen(false)} className={({ isActive }) => `block py-3 font-serif text-[1.7rem] leading-tight ${isActive ? 'text-gold' : ''}`}>{link.label}</NavLink>
                </motion.div>
              ))}
            </nav>
            <div className="flex flex-col gap-1">
              <Button to="/booking" arrow className="mb-3 self-start">Book a Consultation</Button>
              <div className="flex items-center gap-2 min-[22.01rem]:hidden">Theme <ThemeToggle /></div>
              <Link to={account.to} className="flex min-h-11 items-center gap-3"><UserRound className="size-5 text-gold" strokeWidth={1.6} /> {account.label}</Link>
              <a href={whatsappLink()} target="_blank" rel="noreferrer" className="flex min-h-11 items-center gap-3"><WhatsAppIcon className="size-5 text-gold" /> Message us on WhatsApp</a>
              <p className="flex min-h-11 items-center text-ivory/75">{site.email}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
