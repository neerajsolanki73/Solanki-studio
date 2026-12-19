import { Star } from 'lucide-react'
import { sampleContent } from '@/data/site'

export default function Stars({ rating = 5, className = 'size-4.5' }) {
  return (
    <span role="img" aria-label={`${rating} out of 5 stars`} className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} aria-hidden="true" strokeWidth={1.4} className={`${className} text-gold ${n <= Math.round(rating) ? 'fill-gold' : ''}`} />
      ))}
    </span>
  )
}

/** Shown next to ratings and reviews until data/site.js says the content is real. */
export const SampleNote = ({ children = 'Sample reviews for demonstration', className = '' }) =>
  sampleContent ? <p className={`text-sm ${className}`}>{children}</p> : null
