import { MapPin } from 'lucide-react'
import Button from '@/components/common/Button'
import { site } from '@/data/site'

/**
 * Place for Google Maps. Set VITE_GOOGLE_MAPS_EMBED_URL in .env to the address from
 * "Share > Embed a map" and the real map appears here. Until then: a drawing and a link.
 */
export default function MapPanel() {
  const embed = import.meta.env.VITE_GOOGLE_MAPS_EMBED_URL
  if (embed) return <iframe title={`Map of ${site.name}`} src={embed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="block h-[28rem] w-full border-0" />
  if (!site.mapQuery) return null
  return (
    <section aria-label="Find us" className="relative h-[26rem] overflow-hidden bg-sand">
      <svg aria-hidden="true" viewBox="0 0 1600 420" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full" fill="none">
        <path d="M-20 330C240 300 300 400 560 360S900 250 1150 300s300 60 470 20v140H-20z" className="fill-bronze/20" />
        <g className="stroke-surface" strokeWidth="9">
          <path d="M80-20 260 440M330-20 510 440M580-20 760 440M830-20l180 460M1080-20l180 460M1330-20l180 460" />
          <path d="M-20 90 1620-60M-20 210 1620 60M-20 330 1620 180M300 420 1620 300" />
        </g>
        <path d="M-20 260C400 250 700 60 1620 20" className="stroke-gold/70" strokeWidth="16" />
      </svg>
      <div className="absolute top-1/2 left-1/2 flex w-[min(21rem,88vw)] -translate-1/2 flex-col items-center rounded-lg bg-surface p-7 text-center shadow-[0_18px_44px_rgb(23_21_18/0.16)]">
        <MapPin className="size-8 text-bronze-deep" strokeWidth={1.4} aria-hidden="true" />
        <p className="display-sm mt-3">{site.name}</p>
        <p className="text-ash">{site.address.join(', ')}</p>
        <Button href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}`} variant="solid" size="sm" className="mt-5">Open in Google Maps</Button>
      </div>
    </section>
  )
}
