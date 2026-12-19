import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, ExternalLink, LogOut, Menu, TriangleAlert, X } from 'lucide-react'
import Logo from '@/components/layout/Logo'
import ThemeToggle from '@/components/common/ThemeToggle'
import { FeedbackContext } from '@/components/dashboard/useFeedback'
import { useAuth } from '@/context/AuthContext'

function Sidebar({ sections, base, onNavigate }) {
  const { logout } = useAuth()
  const item = 'flex min-h-11 w-full items-center gap-3 rounded-lg px-3.5 text-[0.9375rem] transition-colors'
  const icon = { className: 'size-4.5 shrink-0', strokeWidth: 1.6, 'aria-hidden': true }
  return (
    <div className="on-dark flex h-full flex-col overflow-y-auto bg-charcoal px-4 py-6 text-ivory">
      <Link to="/" aria-label="SOLANKI Studio, home" className="px-2"><Logo /></Link>
      <nav aria-label="Dashboard" className="mt-9 flex-1 space-y-1">
        {sections.map(({ id, label, icon: Icon, count }) => (
          <NavLink key={id} to={id ? `${base}/${id}` : base} end onClick={onNavigate} className={({ isActive }) => `${item} ${isActive ? 'bg-gold font-medium text-ink' : 'text-ivory/85 hover:bg-ivory/10'}`}>
            <Icon {...icon} /><span className="flex-1">{label}</span>
            {count > 0 && <span className="min-w-6 rounded-full border border-current px-1.5 text-center text-xs leading-5 tabular-nums">{count}<span className="sr-only"> need attention</span></span>}
          </NavLink>
        ))}
      </nav>
      <div className="mt-6 space-y-1 border-t border-ivory/15 pt-4">
        <Link to="/" className={`${item} text-ivory/85 hover:bg-ivory/10`}><ExternalLink {...icon} /> View website</Link>
        <button type="button" onClick={logout} className={`${item} text-ivory/85 hover:bg-ivory/10`}><LogOut {...icon} /> Log out</button>
      </div>
    </div>
  )
}

/** Frame of both dashboards: sidebar, title bar and short messages after each action. */
export default function DashboardShell({ sections, base, title, children }) {
  const { user } = useAuth()
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [message, setMessage] = useState(null)
  const timer = useRef(null)
  const drawer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])
  useEffect(() => {
    // Braces matter: newer browsers return a Promise from scrollTo, which React would treat as a cleanup.
    window.scrollTo(0, 0)
  }, [pathname])
  useEffect(() => {
    if (open) drawer.current?.showModal()
  }, [open])

  /** Runs a change and reports the result. Returns true when it was saved. */
  const feedback = useMemo(() => (change, success) => {
    let next = { text: success, ok: true }
    try {
      change()
    } catch (err) {
      next = { text: err.message, ok: false }
    }
    setMessage({ ...next, id: Date.now() })
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setMessage(null), next.ok ? 3500 : 8000)
    return next.ok
  }, [])

  return (
    <FeedbackContext value={feedback}>
      <div className="min-h-svh bg-ivory lg:grid lg:grid-cols-[16.5rem_minmax(0,1fr)]">
        <aside className="sticky top-0 hidden h-svh lg:block"><Sidebar sections={sections} base={base} /></aside>
        {open && (
          <dialog ref={drawer} aria-label="Dashboard menu" onClose={() => setOpen(false)} onClick={(e) => e.target === drawer.current && drawer.current.close()} className="m-0 h-dvh max-h-none w-72 max-w-[85vw] backdrop:bg-[#171512]/60 lg:hidden">
            <Sidebar sections={sections} base={base} onNavigate={() => drawer.current.close()} />
            <button type="button" aria-label="Close menu" onClick={() => drawer.current.close()} className="absolute top-5 right-3 grid size-11 place-items-center text-[#f7f3ed]"><X strokeWidth={1.4} /></button>
          </dialog>
        )}
        <div className="min-w-0">
          <header className="sticky top-0 z-20 flex min-h-18 items-center gap-3 border-b border-charcoal/12 bg-ivory/95 px-4 backdrop-blur-sm sm:px-8">
            <button type="button" aria-label="Open menu" onClick={() => setOpen(true)} className="-ml-2 grid size-11 place-items-center lg:hidden"><Menu strokeWidth={1.5} /></button>
            <h1 className="display-md min-w-0 flex-1 truncate !text-[1.25rem] sm:!text-[1.75rem]">{title}</h1>
            <ThemeToggle />
            <span className="hidden text-right text-[0.9375rem] leading-tight sm:block">{user.name}<span className="block text-sm text-ash">{user.role === 'admin' ? 'Administrator' : 'Client'}</span></span>
          </header>
          <p className="border-b border-bronze/30 bg-sand px-4 py-2.5 text-sm sm:px-8">Demo: logins and data exist only in this browser. Connect a server before using this with real clients.</p>
          <main className="px-4 py-8 sm:px-8 sm:py-10"><motion.div key={pathname} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>{children}</motion.div></main>
        </div>
      </div>
      <div role="status" className="pointer-events-none fixed inset-x-4 bottom-5 z-50 flex justify-center">
        <AnimatePresence>
          {message && (
            <motion.p key={message.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex items-center gap-2.5 rounded-lg bg-[#171512] px-5 py-3 text-[0.9375rem] text-[#f7f3ed] shadow-[0_12px_36px_rgb(23_21_18/0.4)]">
              {message.ok ? <Check className="size-4.5 text-gold" strokeWidth={2} aria-hidden="true" /> : <TriangleAlert className="size-4.5 text-[#eb9c86]" strokeWidth={1.8} aria-hidden="true" />}{message.text}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </FeedbackContext>
  )
}
