import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import Photo, { photoAlt, photoRatio, photoSrc } from '@/components/common/Photo'
import { Reveal } from '@/components/common/Reveal'
import { useScrollLock } from '@/hooks/useScrollLock'

/**
 * Splits photos into rows. Widths follow each photo's own proportions, so a row
 * shares one height and nothing is cropped. Wide single rows alternate with pairs.
 */
function toRows(names) {
  const rows = []
  let row = []
  let sum = 0
  for (const name of names) {
    row.push(name)
    sum += photoRatio(name)
    if (sum >= (rows.length % 2 === 0 ? 1.4 : 2.1)) {
      rows.push(row)
      row = []
      sum = 0
    }
  }
  if (row.length) {
    if (sum < 1.2 && rows.length) rows[rows.length - 1].push(...row)
    else rows.push(row)
  }
  return rows
}

export default function ProjectGallery({ images, title }) {
  const [index, setIndex] = useState(null)
  const isOpen = index !== null
  const close = useCallback(() => setIndex(null), [])
  const step = useCallback((by) => setIndex((i) => (i + by + images.length) % images.length), [images.length])

  return (
    <>
      <div className="flex flex-col gap-[clamp(0.75rem,1.6vw,1.5rem)]">
        {toRows(images).map((row) => (
          <Reveal key={row.join()} className="flex flex-col gap-[clamp(0.75rem,1.6vw,1.5rem)] md:flex-row">
            {row.map((name) => (
              <button
                key={name}
                type="button"
                onClick={() => setIndex(images.indexOf(name))}
                aria-label={`Enlarge photo: ${photoAlt(name)}`}
                className="group block cursor-zoom-in md:basis-0"
                style={{ flexGrow: photoRatio(name) }}
              >
                <div style={{ aspectRatio: photoRatio(name) }}>
                  <Photo name={name} alt="" sizes={`(min-width: 48rem) ${Math.round(92 / row.length)}vw, 100vw`} className="size-full rounded-lg" imgClassName="group-hover:scale-[1.03]" />
                </div>
              </button>
            ))}
          </Reveal>
        ))}
      </div>
      {isOpen && <Lightbox images={images} index={index} title={title} onStep={step} onClose={close} />}
    </>
  )
}

function Lightbox({ images, index, title, onStep, onClose }) {
  const ref = useRef(null)
  const name = images[index]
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
    const onKey = (e) => {
      if (e.key === 'ArrowRight') onStep(1)
      if (e.key === 'ArrowLeft') onStep(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onStep])

  const control = 'grid size-12 place-items-center transition-colors hover:text-gold'
  return (
    <dialog
      ref={ref}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      aria-label={`${title}, photo gallery`}
      className="on-dark m-0 h-dvh max-h-none w-screen max-w-none flex-col bg-charcoal text-ivory open:flex"
    >
      <div className="flex items-center justify-between py-3 pr-3 pl-5 md:px-8">
        <p className="text-[0.9375rem] text-ivory/80 tabular-nums">{title}, {index + 1} of {images.length}</p>
        <button type="button" onClick={onClose} aria-label="Close gallery" className={control}><X strokeWidth={1.3} /></button>
      </div>
      <div className="relative min-h-0 flex-1 overflow-hidden">
        <AnimatePresence initial={false}>
          <motion.img
            key={name}
            src={photoSrc(name, 2000)}
            alt={photoAlt(name)}
            draggable={false}
            drag={images.length > 1 ? 'x' : false}
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={(_, info) => {
              if (Math.abs(info.offset.x) > 70) onStep(info.offset.x < 0 ? 1 : -1)
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
            className="absolute inset-0 size-full touch-pan-y object-contain px-3 md:px-20"
          />
        </AnimatePresence>
      </div>
      <div className="flex items-center justify-between gap-4 py-3 pr-3 pl-5 md:px-8">
        <p className="text-[0.9375rem] text-ivory/80" aria-live="polite">{photoAlt(name)}</p>
        <div className="flex shrink-0">
          <button type="button" onClick={() => onStep(-1)} aria-label="Previous photo" className={control}><ArrowLeft strokeWidth={1.3} /></button>
          <button type="button" onClick={() => onStep(1)} aria-label="Next photo" className={control}><ArrowRight strokeWidth={1.3} /></button>
        </div>
      </div>
    </dialog>
  )
}
