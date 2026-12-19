import Button from '@/components/common/Button'
import CarouselArrows from '@/components/common/CarouselArrows'
import ProjectTile from '@/components/projects/ProjectTile'
import SectionLabel from '@/components/common/SectionLabel'
import { Reveal } from '@/components/common/Reveal'
import { useCarousel } from '@/hooks/useCarousel'
import { usePublished } from '@/utils/store'

// Shown first, in this order. Any other published project follows.
const LEAD = ['luxury-apartment', 'modern-luxury-villa', 'corporate-office', 'nocturne', 'boutique-hotel', 'contemporary-residence', 'premium-penthouse']
const rank = (p) => (LEAD.includes(p.slug) ? LEAD.indexOf(p.slug) : LEAD.length)

export default function ProjectsBand() {
  const projects = [...usePublished('projects')].sort((a, b) => rank(a) - rank(b)).slice(0, 8)
  const carousel = useCarousel(projects.length)
  return (
    <section className="on-dark overflow-hidden bg-charcoal py-16 text-ivory md:py-20 xl:py-12" aria-labelledby="portfolio-title">
      <div className="shell grid gap-x-8 gap-y-10 xl:grid-cols-[17.5rem_minmax(0,1fr)] xl:items-center">
        <Reveal>
          <SectionLabel>Our projects</SectionLabel>
          <h2 id="portfolio-title" className="display-lg mt-5 !text-[clamp(2.1rem,3.1vw,3.1rem)]">A Portfolio of <span className="bg-linear-to-r from-ivory from-45% to-gold to-75% bg-clip-text text-transparent">Excellence</span></h2>
          <p className="mt-5 max-w-[26rem] text-ivory/85">Explore our finest work in residential, commercial and luxury spaces.</p>
          <Button to="/projects" arrow className="mt-7">View All Projects</Button>
        </Reveal>
        <div className="min-w-0">
          <CarouselArrows carousel={carousel} label="projects" className="mb-4 justify-end" />
          <ul ref={carousel.ref} className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 [scrollbar-width:none] xl:mx-0 xl:scroll-px-0 xl:gap-3 xl:px-0">
            {projects.map((project) => (
              <li key={project.id} className="w-[78%] shrink-0 snap-start sm:w-[46%] lg:w-[31%] xl:w-[calc((100%-2.25rem)/4)]"><ProjectTile project={project} /></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
