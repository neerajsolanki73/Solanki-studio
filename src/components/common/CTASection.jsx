import Photo from '@/components/common/Photo'
import Button from '@/components/common/Button'
import { Reveal } from '@/components/common/Reveal'
import WhatsAppIcon from '@/components/common/WhatsAppIcon'
import { whatsappLink } from '@/data/site'

/** Closing invitation of the inner pages, over a photo in both themes. */
export default function CTASection({
  title = 'Tell us about the room you keep thinking about',
  text = 'A first consultation takes forty minutes, by video or at the studio. Bring photos, a floor plan or only a feeling.',
  image = 'ironbark-dusk',
  to = '/booking',
}) {
  return (
    <section className="on-dark relative overflow-hidden bg-charcoal text-ivory">
      <Photo dark name={image} alt="" className="!absolute inset-0" />
      <div aria-hidden="true" className="absolute inset-0 bg-charcoal/70 md:bg-transparent md:bg-linear-to-r md:from-charcoal/95 md:via-charcoal/75 md:via-50% md:to-charcoal/15" />
      <Reveal className="shell relative py-24 md:py-36">
        <h2 className="display-lg max-w-[18ch]">{title}</h2>
        <p className="mt-6 max-w-[34rem] text-lg text-ivory/85">{text}</p>
        <div className="mt-9 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-7">
          <Button to={to} arrow>Book a Consultation</Button>
          <a href={whatsappLink()} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-2.5 transition-colors hover:text-gold">
            <WhatsAppIcon /> Ask on WhatsApp
          </a>
        </div>
      </Reveal>
    </section>
  )
}
