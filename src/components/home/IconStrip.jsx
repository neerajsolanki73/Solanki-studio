import { Link } from 'react-router-dom'
import ServiceIcon from '@/components/services/ServiceIcon'

const items = [
  ['House', 'Residential Design', 'residential-interior-design'],
  ['Building2', 'Commercial Spaces', 'commercial-interior-design'],
  ['Gem', 'Luxury Villas', 'luxury-villas'],
  ['DraftingCompass', 'Architectural Planning', 'architectural-planning'],
  ['Armchair', 'Furniture & Styling', 'furniture-and-styling'],
  ['Box', '3D Interior Visualization', '3d-interior-visualization'],
  ['KeyRound', 'Turnkey Solutions', 'turnkey-interior-solutions'],
]

export default function IconStrip() {
  return (
    <nav id="discover" aria-label="What we do" className="on-dark scroll-mt-16 bg-charcoal text-ivory">
      <ul className="shell flex snap-x overflow-x-auto py-7 [scrollbar-width:none] xl:grid xl:grid-cols-7 xl:px-6">
        {items.map(([icon, label, slug]) => (
          <li key={slug} className="shrink-0 snap-start border-gold/60 not-last:border-r max-xl:w-40">
            <Link to={`/services#${slug}`} className="group flex h-full flex-col items-center gap-2.5 px-4 text-center text-[0.9375rem] leading-snug transition-colors hover:text-gold focus-visible:-outline-offset-2">
              <ServiceIcon name={icon} className="size-8 text-gold transition-transform duration-500 ease-studio group-hover:-translate-y-1" />
              <span className="max-w-[8.5rem]">{label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
