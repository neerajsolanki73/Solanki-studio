import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import Button from '@/components/common/Button'
import InquiryForm from '@/components/common/InquiryForm'
import MapPanel from '@/components/common/MapPanel'
import PageHeader from '@/components/common/PageHeader'
import SocialIcons from '@/components/common/SocialIcons'
import StudioClock from '@/components/common/StudioClock'
import WhatsAppIcon from '@/components/common/WhatsAppIcon'
import { site, whatsappLink } from '@/data/site'
import { useSeo } from '@/hooks/useSeo'

const Detail = ({ icon: Icon, term, children }) => (
  <div className="flex gap-4">
    <Icon className="mt-1 size-5 shrink-0 text-bronze-deep" strokeWidth={1.5} aria-hidden="true" />
    <dl><dt className="text-sm text-ash">{term}</dt><dd>{children}</dd></dl>
  </div>
)

export default function Contact() {
  useSeo({ title: 'Contact', description: 'Write to SOLANKI Studio, call us, send a WhatsApp message or book a free consultation.', image: 'ivoire-salon' })
  return (
    <>
      <PageHeader title="Start with a" accent="Conversation" image="hotel-lobby"><p>Tell us what you are planning. You can also book a time straight away.</p></PageHeader>
      <section className="shell grid gap-x-16 gap-y-16 py-16 md:py-24 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 className="display-lg mb-8">Send us a message</h2>
          <InquiryForm />
        </div>
        <aside aria-label="Other ways to reach us" className="lg:col-span-5 lg:pl-6">
          <div className="on-dark rounded-lg bg-charcoal p-7 text-ivory sm:p-9">
            <h2 className="display-md">Would you rather talk?</h2>
            <p className="mt-3 text-ivory/85">Choose a date and time for a free forty-minute consultation.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button to="/booking" arrow>Book a Consultation</Button>
              <Button href={whatsappLink()} variant="ghost"><WhatsAppIcon /> WhatsApp</Button>
            </div>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            <div className="sm:col-span-2 lg:col-span-1 xl:col-span-2"><Detail icon={Mail} term="Email"><span className="break-all">{site.email}</span></Detail></div>
            <Detail icon={Phone} term="Phone"><a href={`tel:${site.phone.replace(/\s/g, '')}`} className="link-line whitespace-nowrap">{site.phone}</a></Detail>
            <Detail icon={MapPin} term="Studio">{site.address.map((line) => <span key={line} className="block">{line}</span>)}</Detail>
            <Detail icon={Clock} term="Business hours">{site.hours.map((line) => <span key={line} className="block">{line}</span>)}<span className="mt-1 block text-sm text-ash"><StudioClock /></span></Detail>
          </div>
          <div className="mt-8 -ml-2.5 [&_a]:text-bronze-deep [&_a:hover]:text-text"><SocialIcons /></div>
        </aside>
      </section>
      <MapPanel />
    </>
  )
}
