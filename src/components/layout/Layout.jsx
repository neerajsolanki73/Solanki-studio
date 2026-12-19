import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Outlet, ScrollRestoration, useLocation, useNavigation } from 'react-router-dom'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import WhatsAppIcon from '@/components/common/WhatsAppIcon'
import { whatsappLink } from '@/data/site'

/** Thin line at the top of the screen while the next page loads. */
export function LoadingBar() {
  const loading = useNavigation().state === 'loading'
  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-gold"
      initial={false}
      animate={loading ? { scaleX: 0.85, opacity: 1 } : { scaleX: 1, opacity: 0 }}
      transition={loading ? { scaleX: { duration: 2.5, ease: 'easeOut' }, opacity: { duration: 0.1 } } : { duration: 0.35 }}
    />
  )
}

/** First load: the logo house draws itself, then calls `onDrawn`. Without `onDrawn` it is shown already drawn. */
export function Splash({ onDrawn }) {
  const draw = (delay) => ({ initial: onDrawn ? { pathLength: 0 } : false, animate: { pathLength: 1 }, transition: { duration: 1.1, ease: 'easeInOut', delay } })
  return (
    <div role="status" aria-label="Loading" className="on-dark grid min-h-svh place-items-center bg-charcoal text-ivory">
      <div className="flex flex-col items-center gap-5">
        <svg viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-20 text-gold">
          <motion.path {...draw(0)} d="M4 41V18L22 4l18 14v23H28V25l-6-5-6 5v16z" />
          <motion.path {...draw(0.3)} onAnimationComplete={onDrawn} d="M10 41V21l12-9.5" strokeWidth="1" />
        </svg>
        <motion.span initial={onDrawn ? { opacity: 0 } : false} animate={{ opacity: 1 }} transition={{ delay: 0.4, duration: 0.6 }} className="font-serif text-2xl tracking-[0.08em]">SOLANKI</motion.span>
      </div>
    </div>
  )
}

/** The finished splash, fading away over the first page. index.css keeps that page solid underneath. */
export function SplashExit() {
  const [leaving, setLeaving] = useState(false)
  const [gone, setGone] = useState(false)

  // Two frames on, the page underneath has been drawn. Fading any earlier would be skipped on a heavy page.
  useEffect(() => {
    let frame = requestAnimationFrame(() => { frame = requestAnimationFrame(() => setLeaving(true)) })
    return () => cancelAnimationFrame(frame)
  }, [])

  if (gone) return null
  return (
    <motion.div data-splash aria-hidden="true" className="pointer-events-none fixed inset-0 z-[80]" initial={false} animate={{ opacity: leaving ? 0 : 1 }} transition={{ duration: 0.8, ease: 'easeInOut' }} onAnimationComplete={() => leaving && setGone(true)}>
      <Splash />
    </motion.div>
  )
}

export default function Layout({ children }) {
  const { pathname, hash } = useLocation()

  // Arriving at /services#some-service: pages load lazily, so scroll once they are there.
  useEffect(() => {
    if (!hash) return
    const id = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView(), 60)
    return () => clearTimeout(id)
  }, [pathname, hash])

  return (
    <>
      <a href="#main" className="fixed top-3 left-3 z-[70] -translate-y-20 bg-gold px-5 py-3 text-ink focus:translate-y-0">Skip to content</a>
      <LoadingBar />
      <Navbar />
      <motion.main id="main" tabIndex={-1} key={pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, ease: 'easeOut' }} className="min-h-svh outline-none">
        {children ?? <Outlet />}
      </motion.main>
      <Footer />
      <a href={whatsappLink()} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" className="fixed right-4 bottom-4 z-30 grid size-12 place-items-center rounded-full border-2 border-white md:size-14 bg-[#128c4b] text-white shadow-[0_6px_20px_rgb(23_21_18/0.35)] transition-transform duration-300 hover:scale-108 md:right-6 md:bottom-6">
        <WhatsAppIcon className="size-6 md:size-7" />
      </a>
      <ScrollRestoration getKey={(location) => location.key} />
    </>
  )
}
