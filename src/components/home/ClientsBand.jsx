import Button from '@/components/common/Button'
import CarouselArrows from '@/components/common/CarouselArrows'
import Photo from '@/components/common/Photo'
import SectionLabel from '@/components/common/SectionLabel'
import Stars, { SampleNote } from '@/components/common/Stars'
import ReviewCard from '@/components/common/ReviewCard'
import { Reveal } from '@/components/common/Reveal'
import { trust } from '@/data/studio'
import { useCarousel } from '@/hooks/useCarousel'
import { usePublished } from '@/utils/store'

/** Client reviews on the left, the invitation to book in a slanted dark panel on the right. */
export default function ClientsBand() {
  const reviews = usePublished('testimonials')
  const carousel = useCarousel(reviews.length)
  return (
    <div className="grid bg-sand xl:grid-cols-[minmax(0,2.05fr)_minmax(0,1fr)]">
      <section aria-labelledby="clients-title" className="grid gap-x-8 gap-y-10 px-[clamp(1.25rem,4.5vw,4.5rem)] py-16 xl:grid-cols-[15.5rem_minmax(0,1fr)] xl:items-center xl:py-10 xl:pr-14">
        <Reveal>
          <SectionLabel>What our clients say</SectionLabel>
          <h2 id="clients-title" className="display-lg mt-4 !text-[clamp(2.1rem,2.9vw,2.9rem)]">Trusted by Thousands</h2>
          <p className="mt-4 max-w-[26rem] text-ash">Exceptional design, outstanding service. Here’s what our clients have to say.</p>
          <div className="mt-5 inline-flex items-center gap-3 rounded-xl border border-bronze/50 px-4 py-2.5">
            <Stars className="size-4" />
            <p className="text-sm leading-tight"><strong className="block text-base font-medium">{trust.rating}</strong>from {trust.clients} reviews</p>
          </div>
          <SampleNote className="mt-3 text-ash" />
        </Reveal>
        <div className="min-w-0">
          <ul ref={carousel.ref} className="-mx-1 flex snap-x snap-mandatory gap-4 overflow-x-auto p-1 [scrollbar-width:none]">
            {reviews.map((r) => <li key={r.id} className="w-full shrink-0 snap-start sm:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-2rem)/3)] xl:w-[calc((100%-1rem)/2)] 2xl:w-[calc((100%-2rem)/3)]"><ReviewCard review={r} /></li>)}
          </ul>
          <div className="mt-5 flex items-center justify-between gap-4">
            <div className="flex min-w-0 flex-wrap">
              {Array.from({ length: carousel.pages }, (_, i) => (
                <button key={i} type="button" aria-label={`Show review ${i + 1}`} aria-current={i === carousel.index ? 'true' : undefined} onClick={() => carousel.goTo(i)} className="grid size-8 place-items-center">
                  <span className={`rounded-full transition-[width,height,background-color] duration-300 ${i === carousel.index ? 'size-2.5 bg-charcoal' : 'size-2 bg-bronze/60'}`} />
                </button>
              ))}
            </div>
            <CarouselArrows carousel={carousel} label="reviews" className="shrink-0" />
          </div>
        </div>
      </section>

      <section aria-labelledby="book-title" className="on-dark relative flex min-h-[25rem] items-center overflow-hidden bg-charcoal text-ivory xl:-ml-10 xl:rounded-tl-[3rem] xl:[clip-path:polygon(4.5rem_0,100%_0,100%_100%,0_100%)]">
        <Photo dark name="obsidian-arch" alt="" sizes="(min-width: 80rem) 60vw, 130vw" className="!absolute inset-0" imgClassName="-scale-x-100 object-[42%_50%]" />
        <div aria-hidden="true" className="absolute inset-0 bg-linear-to-r from-charcoal from-20% via-charcoal/70 via-55% to-charcoal/5" />
        <svg aria-hidden="true" preserveAspectRatio="none" viewBox="0 0 100 100" className="absolute inset-0 hidden size-full text-gold xl:block">
          <path d="M3.5 97.5 L15 8 Q15.600 2.500 20 2.500 L100 2.500 M3.500 97.500 L100 97.500" fill="none" stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        </svg>
        <Reveal className="relative px-[clamp(1.25rem,4.5vw,4.5rem)] py-16 xl:pr-8 xl:pl-28">
          <h2 id="book-title" className="display-md !text-[clamp(1.9rem,2.3vw,2.4rem)]">Ready to Transform Your Space?</h2>
          <p className="mt-3 max-w-[20rem] text-[0.9375rem] text-ivory/90">Book a free consultation with our expert designers.</p>
          <Button to="/booking" arrow className="mt-6">Book Appointment</Button>
        </Reveal>
      </section>
    </div>
  )
}
