import { Quote } from 'lucide-react'
import Photo from '@/components/common/Photo'
import Stars from '@/components/common/Stars'

export default function ReviewCard({ review }) {
  return (
    <figure className="flex h-full flex-col rounded-lg border border-charcoal/10 bg-ivory p-5 shadow-[0_4px_14px_rgb(23_21_18/0.06)]">
      <div className="flex items-center justify-between">
        <Quote aria-hidden="true" className="size-6 rotate-180 fill-gold text-gold" strokeWidth={1} />
        <Stars rating={review.rating} className="size-3.5" />
      </div>
      <blockquote className="mt-3 flex-1 leading-relaxed">“{review.text}”</blockquote>
      <figcaption className="mt-5 flex items-center gap-3">
        <Photo name={review.image} alt="" sizes="6rem" className="size-11 shrink-0 rounded-full" imgClassName="object-top" />
        <span className="text-[0.9375rem] leading-tight"><span className="block font-medium">{review.name}</span><span className="text-sm text-ash">{review.location}</span></span>
      </figcaption>
    </figure>
  )
}
