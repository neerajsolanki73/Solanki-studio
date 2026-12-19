import { useEffect, useRef, useState } from 'react'
import { animate, useInView } from 'framer-motion'
import { ChevronsLeftRight } from 'lucide-react'
import Photo from '@/components/common/Photo'

/**
 * Two photos of one place with a handle between them. A native range input covers the
 * photos, which gives touch, mouse and keyboard control without custom pointer code.
 * `left` and `right` are { photo, label, flip }. `overlay` sits on the left photo only.
 */
export default function CompareSlider({ left, right, label, overlay, sizes, className = 'aspect-[4/3] md:aspect-[16/9]' }) {
  const [value, setValue] = useState(82)
  const ref = useRef(null)
  const touched = useRef(false)
  const inView = useInView(ref, { once: true, amount: 0.4 })

  // Slides once on arrival, to show that the handle moves.
  useEffect(() => {
    if (!inView || touched.current) return
    const controls = animate(82, 50, {
      duration: 1.8,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => (touched.current ? controls.stop() : setValue(v)),
    })
    return () => controls.stop()
  }, [inView])

  const chip = 'absolute bottom-4 rounded-lg bg-[#171512]/75 px-4 py-2 text-[0.9375rem] text-[#f7f3ed] transition-opacity duration-300'
  return (
    <div ref={ref} className={`relative overflow-hidden select-none ${className}`}>
      <Photo name={right.photo} sizes={sizes} className="!absolute inset-0" imgClassName={right.flip ? '-scale-x-100' : ''} />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - value}% 0 0)` }}>
        <Photo name={left.photo} sizes={sizes} className="size-full" imgClassName={left.flip ? '-scale-x-100' : ''} />
        {overlay}
      </div>
      <span aria-hidden="true" className={`${chip} left-4 ${value < 22 ? 'opacity-0' : ''}`}>{left.label}</span>
      <span aria-hidden="true" className={`${chip} right-4 ${value > 78 ? 'opacity-0' : ''}`}>{right.label}</span>
      <input
        type="range"
        min="0"
        max="100"
        step="0.5"
        value={value}
        aria-label={label}
        aria-valuetext={`${Math.round(value)} percent ${left.label}, ${Math.round(100 - value)} percent ${right.label}`}
        onPointerDown={() => (touched.current = true)}
        onChange={(e) => {
          touched.current = true
          setValue(Number(e.target.value))
        }}
        className="peer absolute inset-0 z-10 m-0 size-full cursor-ew-resize touch-pan-y appearance-none bg-transparent opacity-0"
      />
      <div
        aria-hidden="true"
        style={{ left: `${value}%` }}
        className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-[#f7f3ed] peer-focus-visible:[&>span]:outline-2 peer-focus-visible:[&>span]:outline-offset-4 peer-focus-visible:[&>span]:outline-gold"
      >
        <span className="absolute top-1/2 left-1/2 grid size-11 -translate-1/2 place-items-center rounded-full bg-[#f7f3ed] text-ink shadow-[0_4px_16px_rgb(23_21_18/0.3)]">
          <ChevronsLeftRight className="size-5" strokeWidth={1.6} />
        </span>
      </div>
    </div>
  )
}

const FLIPPED = new Set(['london-before']) // mirrored so its window matches the finished room

/** Slider for a project's before and after photos. */
export const BeforeAfter = ({ before, after, ...props }) => (
  <CompareSlider left={{ photo: before, label: 'Before', flip: FLIPPED.has(before) }} right={{ photo: after, label: 'After' }} label="Compare before and after" {...props} />
)
