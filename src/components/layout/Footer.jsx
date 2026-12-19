import { Link } from 'react-router-dom'
import { Heart, Mail, MapPin, Phone } from 'lucide-react'
import Logo from '@/components/layout/Logo'
import Newsletter from '@/components/layout/Newsletter'
import SocialIcons from '@/components/common/SocialIcons'
import { site } from '@/data/site'

const quickLinks = [['Home', '/'], ['Projects', '/projects'], ['Services', '/services'], ['About', '/about'], ['Budget Calculator', '/calculator']]
const support = [['FAQs', '/faq'], ['Privacy Policy', '/privacy'], ['Terms of Service', '/terms'], ['Contact', '/contact'], ['Client Login', '/login']]
const icon = { className: 'size-4.5 shrink-0 text-gold', strokeWidth: 1.6, 'aria-hidden': true }

const LinkList = ({ title, links }) => (
  <nav aria-label={title}>
    <h2 className="mb-2 !font-sans !text-base !font-medium">{title}</h2>
    <ul>
      {links.map(([label, to]) => (
        <li key={to}><Link to={to} className="inline-block py-1.5 text-ivory/80 transition-colors hover:text-gold">{label}</Link></li>
      ))}
    </ul>
  </nav>
)

export default function Footer() {
  return (
    <footer className="on-dark border-t border-gold/25 bg-charcoal text-[0.9375rem] text-ivory">
      <div className="shell grid grid-cols-2 gap-x-8 gap-y-10 py-14 md:grid-cols-6 xl:grid-cols-[1.35fr_0.9fr_0.9fr_1.35fr_1.15fr_1.6fr] xl:gap-x-6">
        <div className="col-span-2 xl:col-span-1">
          <Link to="/" aria-label="SOLANKI Studio, home"><Logo /></Link>
          <p className="mt-4 text-ivory/80">{site.tagline}</p>
        </div>
        <div className="md:col-span-2 xl:col-span-1"><LinkList title="Quick Links" links={quickLinks} /></div>
        <div className="md:col-span-2 xl:col-span-1"><LinkList title="Support" links={support} /></div>
        <div className="col-span-2 xl:col-span-1">
          <h2 className="mb-2 !font-sans !text-base !font-medium">Get in Touch</h2>
          <ul className="text-ivory/80">
            <li><a href={`tel:${site.phone.replace(/\s/g, '')}`} className="flex items-center gap-3 py-1.5 transition-colors hover:text-gold"><Phone {...icon} />{site.phone}</a></li>
            <li className="flex items-center gap-3 py-1.5"><Mail {...icon} />{site.email}</li>
            <li className="flex items-center gap-3 py-1.5"><MapPin {...icon} />{site.footerLocation}</li>
          </ul>
        </div>
        <div className="col-span-2 md:col-span-2 xl:col-span-1">
          <h2 className="mb-1 !font-sans !text-base !font-medium">Follow Us</h2>
          <div className="-ml-2.5"><SocialIcons /></div>
        </div>
        <div className="col-span-2 xl:col-span-1 xl:border-l xl:border-ivory/15 xl:pl-7"><Newsletter /></div>
      </div>
      <div className="border-t border-ivory/12">
        <div className="shell flex flex-wrap justify-between gap-x-8 gap-y-2 py-5 pr-24 text-sm text-ivory/75">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p className="flex items-center gap-1.5">Crafted with <Heart aria-label="love" className="size-4 fill-[#d9502e] text-[#d9502e]" /> by Neeraj Solanki</p>
        </div>
      </div>
    </footer>
  )
}
