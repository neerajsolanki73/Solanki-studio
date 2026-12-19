import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react'
import CTASection from '@/components/common/CTASection'
import PageHeader from '@/components/common/PageHeader'
import Photo from '@/components/common/Photo'
import ReviewCard from '@/components/common/ReviewCard'
import Stars, { SampleNote } from '@/components/common/Stars'
import { Reveal } from '@/components/common/Reveal'
import { trust } from '@/data/studio'
import { useSeo } from '@/hooks/useSeo'
import { usePublished } from '@/utils/store'

export default function Testimonials() {
  useSeo({ title: 'Testimonials', description: 'What clients say about working with SOLANKI Studio on homes, villas, offices and hotels.', image: 'ivoire-hearth' })
  const reviews = usePublished('testimonials')
  const [[index, direction], setSlide] = useState([0, 1])
  const step = (by) => setSlide(([i]) => [(i + by + reviews.length) % reviews.length, by])
  const review = reviews[index] ?? reviews[0]
  const button = 'grid size-13 place-items-center rounded-full border border-charcoal/35 transition-colors duration-300 hover:border-gold hover:bg-gold hover:text-ink'

  return (
    <>
      <PageHeader title="Trusted by" accent="Thousands" image="ivoire-salon">
        <p>Exceptional design, outstanding service. Here’s what our clients have to say.</p>
        <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-base">
          <Stars />
          <span>{trust.rating} from {trust.clients} reviews</span>
          <SampleNote className="rounded-full border border-ivory/40 px-3 py-1">Sample reviews and figures for demonstration</SampleNote>
        </div>
      </PageHeader>

      {review ? (
        <>
          <section className="shell overflow-hidden py-16 md:py-24" aria-roledescription="carousel" aria-label="Featured reviews">
            <AnimatePresence mode="wait" initial={false}>
              <motion.figure
                key={review.id}
                initial={{ opacity: 0, x: 40 * direction }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 * direction }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="grid gap-x-14 gap-y-8 md:min-h-[25rem] md:grid-cols-[minmax(0,20rem)_1fr] md:items-center"
              >
                <Photo name={review.image} alt={`Portrait of ${review.name}`} sizes="(min-width: 48rem) 36rem, 20rem" className="aspect-[4/5] w-44 rounded-lg md:w-full" imgClassName="object-top" />
                <div>
                  <Quote aria-hidden="true" className="size-11 rotate-180 fill-gold text-gold" strokeWidth={1} />
                  <blockquote className="display-lg mt-6 max-w-[24ch] !text-[clamp(1.7rem,3.2vw,3rem)] !leading-[1.25]">{review.text}</blockquote>
                  <figcaption className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                    <span><span className="block text-lg font-medium">{review.name}</span><span className="text-ash">{[review.location, review.project].filter(Boolean).join('. ')}</span></span>
                    <Stars rating={review.rating} />
                  </figcaption>
                </div>
              </motion.figure>
            </AnimatePresence>
            <div className="mt-10 flex items-center gap-5">
              <button type="button" onClick={() => step(-1)} aria-label="Previous review" className={button}><ArrowLeft className="size-5" strokeWidth={1.5} /></button>
              <button type="button" onClick={() => step(1)} aria-label="Next review" className={button}><ArrowRight className="size-5" strokeWidth={1.5} /></button>
              <p aria-live="polite" className="text-ash tabular-nums">{reviews.indexOf(review) + 1} of {reviews.length}</p>
            </div>
          </section>
          <section className="bg-sand py-16 md:py-24">
            <div className="shell">
              <Reveal><h2 className="display-lg">All reviews</h2></Reveal>
              <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {reviews.map((r, i) => <Reveal as="li" key={r.id} delay={(i % 3) * 0.07}><ReviewCard review={r} /></Reveal>)}
              </ul>
            </div>
          </section>
        </>
      ) : (
        <p className="shell py-24 text-lg text-ash">No reviews have been published yet.</p>
      )}
      <CTASection title="Let’s make yours the next story" image="ironbark-terrace" />
    </>
  )
}
