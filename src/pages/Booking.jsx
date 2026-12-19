import BookingForm from '@/components/booking/BookingForm'
import PageHeader from '@/components/common/PageHeader'
import WhatsAppIcon from '@/components/common/WhatsAppIcon'
import { site, whatsappLink } from '@/data/site'
import { useSeo } from '@/hooks/useSeo'

const steps = [
  ['Pick a time', 'Tell us about the space and choose a date that suits you.'],
  ['We confirm', 'The studio checks the calendar and confirms your appointment.'],
  ['We talk', 'Forty minutes by video or in person. Bring photos or a floor plan if you have them.'],
]

export default function Booking() {
  useSeo({ title: 'Book a Consultation', description: 'Choose a date and time for a free design consultation with SOLANKI Studio.', image: 'studio-table' })
  return (
    <>
      <PageHeader compact title="Book a Free" accent="Consultation" image="studio-table"><p>Forty minutes with a designer, at no cost and with no obligation.</p></PageHeader>
      <section className="shell grid gap-x-16 gap-y-16 py-14 md:py-20 lg:grid-cols-[minmax(0,1fr)_20rem] xl:grid-cols-[minmax(0,1fr)_24rem]">
        <BookingForm />
        <aside className="space-y-8 self-start lg:sticky lg:top-24">
          <div className="rounded-lg bg-sand p-7">
            <h2 className="display-md">What happens next</h2>
            <ol className="mt-5 space-y-5">
              {steps.map(([title, text], i) => (
                <li key={title} className="flex gap-4">
                  <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full bg-gold text-sm font-medium text-ink">{i + 1}</span>
                  <span><span className="block font-medium">{title}</span><span className="text-[0.9375rem] text-ash">{text}</span></span>
                </li>
              ))}
            </ol>
          </div>
          <div className="text-[0.9375rem]">
            <p className="text-ash">Prefer to ask first?</p>
            <a href={whatsappLink()} target="_blank" rel="noreferrer" className="flex min-h-11 items-center gap-3 transition-colors hover:text-bronze-deep"><WhatsAppIcon /> Message us on WhatsApp</a>
            <p>{site.email}</p>
          </div>
        </aside>
      </section>
    </>
  )
}
