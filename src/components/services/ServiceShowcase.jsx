import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import CarouselArrows from '@/components/common/CarouselArrows'
import Photo from '@/components/common/Photo'
import SectionLabel from '@/components/common/SectionLabel'
import ServiceIcon from '@/components/services/ServiceIcon'
import { Reveal } from '@/components/common/Reveal'
import { useCarousel } from '@/hooks/useCarousel'
import { usePublished } from '@/utils/store'

/** Service cards: a grid on phones and tablets, one horizontal row on desktop. */
export default function ServiceShowcase() {
  const services = usePublished('services')
  const carousel = useCarousel(services.length)
  return (
    <section className="border-t border-charcoal/10 bg-sand py-16 md:py-20" aria-labelledby="services-title">
      <Reveal className="shell mb-10 flex flex-wrap items-end justify-between gap-6">
        <div>
          <SectionLabel>Our services</SectionLabel>
          <h2 id="services-title" className="display-lg mt-4">Everything a Space Needs</h2>
        </div>
        <div className="flex items-center gap-5">
          <Link to="/services" className="link-line">View all services</Link>
          <CarouselArrows carousel={carousel} label="services" className="max-lg:hidden" />
        </div>
      </Reveal>
      <ul
        ref={carousel.ref}
        className="grid gap-3 sm:gap-4 px-[clamp(1.25rem,4.5vw,4.5rem)] [scrollbar-width:none] grid-cols-2 md:grid-cols-4 lg:flex lg:snap-x lg:snap-mandatory lg:scroll-px-[clamp(1.25rem,4.5vw,4.5rem)] lg:overflow-x-auto"
      >
        {services.map((s) => (
          <li key={s.id} className="lg:w-[calc((min(100vw,100rem)-12vw)/4)] lg:shrink-0 lg:snap-start">
            <Link to={`/services#${s.slug}`} className="group flex h-full flex-col overflow-hidden rounded-lg bg-surface transition-shadow duration-500 hover:shadow-[0_18px_44px_rgb(23_21_18/0.14)] focus-visible:-outline-offset-3">
              <Photo name={s.image} alt="" sizes="(min-width: 64rem) 36vw, (min-width: 26rem) 60vw, 130vw" className="aspect-[16/11]" imgClassName="group-hover:scale-105" />
              <span className="relative flex flex-1 flex-col px-4 pt-8 pb-4 sm:px-5 sm:pt-9 sm:pb-5">
                <span className="absolute -top-6 left-4 sm:left-5 grid size-12 place-items-center rounded-full bg-[#171512]"><ServiceIcon name={s.icon} className="size-5.5 text-gold" /></span>
                <span className="display-sm max-sm:!text-[1.0625rem] md:max-lg:!text-[1.0625rem]">{s.title}</span>
                <span className="mt-2 flex-1 text-[0.9375rem] leading-relaxed text-ash max-sm:sr-only md:max-lg:sr-only">{s.short}</span>
                <span className="mt-auto flex items-center gap-2 pt-4 text-[0.9375rem] font-medium text-bronze-deep">Explore <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.7} aria-hidden="true" /></span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
