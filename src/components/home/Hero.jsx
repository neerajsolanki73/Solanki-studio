import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Mouse, Play } from 'lucide-react'
import Button from '@/components/common/Button'
import Photo, { COVER_SIZES, preloadPhoto } from '@/components/common/Photo'
import SectionLabel from '@/components/common/SectionLabel'
import Showreel from '@/components/home/Showreel'
import Stars from '@/components/common/Stars'
import { sampleContent } from '@/data/site'
import { trust } from '@/data/studio'

// This file loads while the splash is on screen, so the cover photo can be ready when it leaves.
const COVER = 'mumbai-living'
preloadPhoto(COVER, COVER_SIZES)

const ease = [0.22, 1, 0.36, 1]
const rise = (delay) => ({ initial: { opacity: 0, y: 28 }, animate: { opacity: 1, y: 0 }, transition: { duration: 1, ease, delay } })

export default function Hero() {
  const [reelOpen, setReelOpen] = useState(false)

  return (
    <section aria-label="Introduction" className="on-dark relative flex min-h-[max(42rem,100svh)] flex-col overflow-hidden bg-charcoal text-ivory lg:min-h-[max(40rem,88svh)]">
      <motion.div className="absolute inset-0" initial={{ scale: 1.07 }} animate={{ scale: 1 }} transition={{ duration: 2.6, ease }}>
        <Photo dark name={COVER} priority sizes={COVER_SIZES} className="size-full" imgClassName="object-[62%_50%] md:object-[50%_70%]" />
      </motion.div>
      <div aria-hidden="true" className="absolute inset-0 bg-linear-to-b from-charcoal/85 via-charcoal/65 to-charcoal/55 md:bg-linear-to-r md:from-charcoal md:from-10% md:via-charcoal/80 md:via-55% md:to-charcoal/30 xl:from-8% xl:via-38% xl:to-charcoal/5 xl:to-72%" />
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-36 bg-linear-to-b from-charcoal/80 to-transparent" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-charcoal/85 to-transparent" />

      <div className="shell relative flex flex-1 flex-col justify-center pt-28 pb-10">
        <motion.div {...rise(0.1)}><SectionLabel trailing className="whitespace-nowrap">Interior design & architecture</SectionLabel></motion.div>
        <h1 className="display-xl mt-5 max-sm:text-[10vw] lg:text-[clamp(3.5rem,5.2vw,5.75rem)]">
          <motion.span {...rise(0.18)} className="block">Spaces That Inspire.</motion.span>
          <motion.span {...rise(0.28)} className="block text-gold">Design That Lasts.</motion.span>
        </h1>
        <motion.p {...rise(0.38)} className="mt-6 max-w-[27rem] text-lg text-ivory/90 md:text-xl md:leading-relaxed">
          Luxury residential and commercial interior design crafted for a better tomorrow.
        </motion.p>
        <motion.div {...rise(0.48)} className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <Button to="/projects" arrow>Explore Projects</Button>
          <Button variant="ghost" onClick={() => setReelOpen(true)}><Play className="size-4 fill-current" aria-hidden="true" /> Watch Showreel</Button>
          <Link to="/booking" className="inline-flex min-h-12 items-center justify-center px-3 text-[0.9375rem] font-medium transition-colors hover:text-gold">Book a Consultation</Link>
        </motion.div>
        <motion.div {...rise(0.58)} className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
          <div aria-hidden="true" className="flex -space-x-3">
            {['client-1', 'client-2', 'client-3', 'client-6'].map((name) => (
              <Photo key={name} name={name} sizes="5rem" priority className="size-11 rounded-full ring-2 ring-charcoal" imgClassName="object-top" />
            ))}
          </div>
          <div>
            <p className="leading-tight font-medium">{trust.rating}</p>
            <div className="mt-1"><Stars className="size-4" /></div>
          </div>
          <p className="text-[0.9375rem] leading-snug">
            Trusted by {trust.clients} Clients
            {sampleContent && <span className="block text-[0.8125rem] text-ivory/75">Sample figures</span>}
          </p>
        </motion.div>
      </div>

      <button type="button" onClick={() => document.getElementById('discover').scrollIntoView({ behavior: 'smooth' })} className="absolute right-[clamp(1.25rem,4.5vw,4.5rem)] bottom-7 hidden min-h-12 items-center gap-3 text-[0.9375rem] transition-colors hover:text-gold lg:flex">
        <motion.span animate={{ y: [0, 5, 0] }} transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}><Mouse className="size-6" strokeWidth={1.3} aria-hidden="true" /></motion.span>
        Scroll Down
      </button>
      {reelOpen && <Showreel onClose={() => setReelOpen(false)} />}
    </section>
  )
}
