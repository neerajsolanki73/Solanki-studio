import { ArrowLeft, ArrowRight } from 'lucide-react'

export default function CarouselArrows({ carousel, label, className = '' }) {
  const button = 'grid size-11 place-items-center rounded-full border border-current transition-[color,opacity,background-color,border-color] duration-300 not-disabled:hover:border-gold not-disabled:hover:bg-gold not-disabled:hover:text-ink disabled:opacity-35'
  return (
    <div className={`flex gap-2 ${className}`}>
      <button type="button" aria-label={`Previous ${label}`} disabled={carousel.atStart} onClick={carousel.previous} className={button}><ArrowLeft className="size-4.5" strokeWidth={1.6} /></button>
      <button type="button" aria-label={`Next ${label}`} disabled={carousel.atEnd} onClick={carousel.next} className={button}><ArrowRight className="size-4.5" strokeWidth={1.6} /></button>
    </div>
  )
}
