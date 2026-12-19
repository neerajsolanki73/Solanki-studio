import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

const base =
  'group inline-flex items-center justify-center gap-2.5 rounded-full text-[0.9375rem] font-medium whitespace-nowrap transition-colors duration-300 disabled:opacity-60'

const sizes = { md: 'min-h-12 px-7 py-3', sm: 'min-h-10 px-5 py-2' }

const variants = {
  gold: 'bg-gold text-ink hover:bg-[#dabb86]',
  solid: 'bg-charcoal text-ivory hover:bg-bronze-deep hover:text-ivory',
  outline: 'border border-charcoal/35 text-charcoal hover:border-charcoal hover:bg-charcoal hover:text-ivory',
  ghost: 'border border-ivory/75 text-ivory hover:bg-ivory hover:text-charcoal',
  danger: 'bg-error text-ivory hover:opacity-85',
}

/** Renders a router link, an external link or a button, depending on the props. */
export default function Button({ to, href, variant = 'gold', size = 'md', arrow = false, className = '', children, ...props }) {
  const classes = `${base} ${sizes[size]} ${variants[variant]} ${className}`
  const content = (
    <>
      {children}
      {arrow && <ArrowRight className="size-4.5 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.7} aria-hidden="true" />}
    </>
  )
  if (to) return <Link to={to} className={classes} {...props}>{content}</Link>
  if (href) return <a href={href} target="_blank" rel="noreferrer" className={classes} {...props}>{content}</a>
  return <button type="button" className={classes} {...props}>{content}</button>
}
