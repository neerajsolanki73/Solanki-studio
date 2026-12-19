import { Link } from 'react-router-dom'
import CTASection from '@/components/common/CTASection'
import FloorPlan from '@/components/services/FloorPlan'
import PageHeader from '@/components/common/PageHeader'
import Photo from '@/components/common/Photo'
import { Reveal, Unveil } from '@/components/common/Reveal'
import RoomPreview from '@/components/services/RoomPreview'
import ServiceIcon from '@/components/services/ServiceIcon'
import { usePublished } from '@/utils/store'
import { useSeo } from '@/hooks/useSeo'

function Links({ service, dark }) {
  return (
    <p className={`mt-9 flex flex-wrap gap-x-8 gap-y-4 ${dark ? 'text-gold' : ''}`}>
      <Link to={`/booking?type=${encodeURIComponent(service.projectType)}`} className="link-line">
        Book a consultation
      </Link>
      <Link to={`/projects?category=${encodeURIComponent(service.category)}`} className="link-line">
        {service.category === 'Luxury Villas' ? 'See luxury villas' : `See ${service.category.toLowerCase()} projects`}
      </Link>
    </p>
  )
}

/** Title, text, inclusions and links: the same content in every layout below. */
function Copy({ service, dark = false, columns = false }) {
  const muted = dark ? 'text-ivory/75' : 'text-ash'
  const rule = dark ? 'border-ivory/20' : 'border-charcoal/15'
  return (
    <div className={columns ? 'grid gap-x-16 gap-y-10 lg:grid-cols-12' : ''}>
      <Reveal className={columns ? 'lg:col-span-6' : ''}>
        <h2 className="display-lg">{service.title}</h2>
        <p className={`mt-6 max-w-[36rem] text-lg ${muted}`}>{service.description}</p>
        {columns && <Links service={service} dark={dark} />}
      </Reveal>
      <Reveal delay={0.1} className={columns ? 'lg:col-span-5 lg:col-start-8' : 'mt-10'}>
        <ul className={`border-t ${rule}`}>
          {(service.includes ?? []).map((item) => (
            <li key={item} className={`border-b py-3 ${rule}`}>{item}</li>
          ))}
        </ul>
        <dl className="mt-6 grid gap-x-8 gap-y-4 text-[0.9375rem] sm:grid-cols-2">
          <div>
            <dt className={muted}>Usual timeline</dt>
            <dd>{service.timeline}</dd>
          </div>
          <div>
            <dt className={muted}>Suits</dt>
            <dd>{service.suits}</dd>
          </div>
        </dl>
        {!columns && <Links service={service} dark={dark} />}
      </Reveal>
    </div>
  )
}

/** Compositions that repeat down the page, so neighbors never share one. */
const general = [
  (s) => (
    <div className="shell grid gap-x-16 gap-y-12 py-20 md:py-28 lg:grid-cols-12 lg:items-center">
      <Unveil className="aspect-[4/5] max-h-[52rem] w-full overflow-hidden rounded-lg lg:col-span-7">
        <Photo name={s.image} sizes="(min-width: 64rem) 80vw, 120vw" className="size-full" imgClassName="object-[70%_50%]" />
      </Unveil>
      <div className="lg:col-span-5"><Copy service={s} /></div>
    </div>
  ),
  (s) => (
    <div className="pb-20 md:pb-28">
      <Unveil className="h-[60vw] max-h-[46rem]"><Photo name={s.image} className="size-full" /></Unveil>
      <div className="shell pt-14 md:pt-20"><Copy service={s} columns /></div>
    </div>
  ),
  (s) => (
    <div className="on-dark grid bg-charcoal text-ivory lg:grid-cols-2">
      <div className="px-[clamp(1.25rem,4.5vw,4.5rem)] py-20 md:py-28 lg:pr-16"><Copy service={s} dark /></div>
      <div className="relative order-first h-[75vw] lg:order-last lg:h-auto">
        <Photo name={s.image} sizes="100vw" className="!absolute inset-0" imgClassName="object-[45%_50%]" />
      </div>
    </div>
  ),
]

/** Services with something of their own to show. */
const special = {
  'space-optimization': (s) => (
    <div className="bg-sand py-20 md:py-28">
      <div className="shell grid gap-x-16 gap-y-14 lg:grid-cols-12">
        <div className="lg:col-span-5"><Copy service={s} /></div>
        <Reveal className="lg:col-span-7 lg:pt-3"><FloorPlan /></Reveal>
      </div>
    </div>
  ),
  '3d-interior-visualization': (s) => (
    <div className="bg-sand py-20 md:py-28">
      <div className="shell grid gap-x-16 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-7"><RoomPreview full className="h-[26rem] sm:h-[34rem] lg:h-full lg:min-h-[38rem]" /></div>
        <div className="lg:col-span-5"><Copy service={s} /></div>
      </div>
    </div>
  ),
  'furniture-and-styling': (s) => (
    <div className="shell grid gap-x-16 gap-y-14 py-20 md:py-28 lg:grid-cols-12 lg:items-center">
      <div className="lg:col-span-5"><Copy service={s} /></div>
      <div className="grid grid-cols-12 items-end gap-[clamp(0.75rem,1.6vw,1.5rem)] lg:col-span-7">
        <Unveil className="col-span-7 aspect-[3/4] overflow-hidden rounded-lg">
          <Photo name={s.image} sizes="(min-width: 64rem) 60vw, 100vw" className="size-full" imgClassName="object-[55%_50%]" />
        </Unveil>
        <Unveil delay={0.15} className="col-span-5 mb-[22%] aspect-[3/4] overflow-hidden rounded-lg">
          <Photo name="armchair" sizes="(min-width: 64rem) 40vw, 70vw" className="size-full" />
        </Unveil>
      </div>
    </div>
  ),
}

export default function Services() {
  const services = usePublished('services')
  useSeo({
    title: 'Services',
    description:
      'Residential and commercial interior design, architectural planning, space optimization, furniture and styling, and turnkey interiors.',
    image: 'marble-kitchen',
  })

  const jumpTo = (event, slug) => {
    event.preventDefault()
    window.history.replaceState(window.history.state, '', `#${slug}`)
    document.getElementById(slug).scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <PageHeader title="Every Service," accent="One Team" image="marble-kitchen">
        <p>Take one service or the whole project. The same team stays with you either way, so nothing is lost between the plan and the finished room.</p>
      </PageHeader>

      <nav aria-label="Services on this page" className="shell py-14 md:py-20">
        <ul className="grid border-t border-charcoal/15 sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-4">
          {services.map((s) => (
            <li key={s.slug}>
              <a
                href={`#${s.slug}`}
                onClick={(e) => jumpTo(e, s.slug)}
                className="flex h-full min-h-20 items-center gap-4 border-b border-charcoal/15 py-4 transition-colors duration-300 hover:text-bronze-deep"
              >
                <ServiceIcon name={s.icon} className="size-7 shrink-0 text-bronze-deep" />
                <span className="font-serif text-[1.1875rem] leading-snug">{s.title}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {services.map((s, i) => (
        <section key={s.id} id={s.slug} className="scroll-mt-16">
          {(special[s.slug] ?? general[i % general.length])(s)}
        </section>
      ))}

      <CTASection
        title="Not sure which service you need?"
        text="Most clients are not. Describe the space and the problem, and we will suggest the smallest scope that solves it."
        image="ivoire-family"
      />
    </>
  )
}
