import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Pause, Play, X } from 'lucide-react'
import { photoSrc } from '@/components/common/Photo'
import { usePublished } from '@/utils/store'
import { useScrollLock } from '@/hooks/useScrollLock'

const SECONDS = 4.5

/** Full-screen film of the portfolio, made from the project photography. */
export default function Showreel({ onClose }) {
  const ref = useRef(null)
  const projects = usePublished('projects')
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(true)
  const project = projects[index % projects.length]
  useScrollLock(true)

  useEffect(() => {
    const dialog = ref.current
    const opener = document.activeElement
    dialog.showModal()
    return () => {
      dialog.close()
      opener?.focus?.({ preventScroll: true })
    }
  }, [])

  useEffect(() => {
    const upcoming = new Image()
    upcoming.src = photoSrc(projects[(index + 1) % projects.length].cover, 2000)
    if (!playing) return
    const id = setTimeout(() => setIndex((i) => (i + 1) % projects.length), SECONDS * 1000)
    return () => clearTimeout(id)
  }, [index, playing, projects])

  const control = 'grid size-12 place-items-center rounded-full border border-ivory/60 bg-charcoal/40 transition-colors duration-300 hover:bg-ivory hover:text-charcoal'
  return (
    <dialog
      ref={ref}
      aria-label="Showreel of our projects"
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      className="on-dark m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden bg-charcoal text-ivory"
    >
      <AnimatePresence initial={false}>
        <motion.img
          key={project.slug}
          src={photoSrc(project.cover, 2000)}
          alt=""
          className="absolute inset-0 size-full object-cover"
          initial={{ opacity: 0, scale: 1 }}
          animate={{ opacity: 1, scale: 1.08 }}
          exit={{ opacity: 0 }}
          transition={{ opacity: { duration: 1.1 }, scale: { duration: SECONDS + 1.5, ease: 'linear' } }}
        />
      </AnimatePresence>
      <div className="absolute inset-0 bg-linear-to-t from-charcoal/85 via-transparent to-charcoal/50" />
      <div className="absolute inset-x-0 top-0 flex justify-end gap-3 p-5 md:p-8">
        <button type="button" onClick={() => setPlaying((v) => !v)} aria-label={playing ? 'Pause showreel' : 'Play showreel'} className={control}>
          {playing ? <Pause className="size-5" strokeWidth={1.5} /> : <Play className="size-5" strokeWidth={1.5} />}
        </button>
        <button type="button" onClick={onClose} aria-label="Close showreel" className={control}><X className="size-5" strokeWidth={1.5} /></button>
      </div>
      <div className="shell absolute inset-x-0 bottom-0 pb-8 md:pb-12">
        <motion.div key={project.slug} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }}>
          <p className="text-gold">{project.location}</p>
          <p className="display-lg mt-1">{project.title}</p>
          <Link to={`/projects/${project.slug}`} className="link-line mt-4 inline-flex items-center gap-2">View project <ArrowRight className="size-4" strokeWidth={1.5} /></Link>
        </motion.div>
        <div aria-hidden="true" className="mt-8 flex gap-1.5">
          {projects.map((p, i) => <span key={p.slug} className={`h-0.5 flex-1 transition-colors duration-500 ${i <= index ? 'bg-gold' : 'bg-ivory/30'}`} />)}
        </div>
      </div>
    </dialog>
  )
}
