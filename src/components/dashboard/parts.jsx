import { Link } from 'react-router-dom'

const tones = {
  attention: { dot: 'bg-gold', text: ['New', 'Requested', 'Waiting', 'Changes requested'] },
  good: { dot: 'bg-good', text: ['Confirmed', 'Completed', 'Approved', 'Active', 'Published', 'Qualified'] },
  off: { dot: 'bg-error', text: ['Cancelled', 'Paused', 'On hold'] },
}

/** Colored dot plus the status in words. */
export function StatusBadge({ status }) {
  const dot = Object.values(tones).find((t) => t.text.includes(status))?.dot ?? 'bg-ash'
  return <span className="inline-flex items-center gap-2 rounded-full border border-charcoal/20 px-3 py-1 text-sm whitespace-nowrap"><span aria-hidden="true" className={`size-2 rounded-full ${dot}`} />{status}</span>
}

export function Panel({ title, action, children, className = '' }) {
  return (
    <section className={`min-w-0 rounded-lg border border-charcoal/12 bg-surface p-5 sm:p-6 ${className}`}>
      {title && <div className="mb-5 flex flex-wrap items-center justify-between gap-3"><h2 className="!font-sans text-lg !font-medium">{title}</h2>{action}</div>}
      {children}
    </section>
  )
}

export function StatTile({ label, value, note, to }) {
  return (
    <Link to={to} className="block rounded-lg border border-charcoal/12 bg-surface p-5 transition-colors hover:border-bronze">
      <span className="block text-[0.9375rem] text-ash">{label}</span>
      <span className="mt-1 block font-serif lining-nums text-[2.5rem] leading-tight">{value}</span>
      <span className="block text-sm text-ash">{note}</span>
    </Link>
  )
}

export const Empty = ({ title, children }) => (
  <div className="rounded-lg border border-dashed border-charcoal/25 px-6 py-12 text-center">
    <p className="display-sm">{title}</p>
    <div className="mx-auto mt-2 max-w-md text-[0.9375rem] text-ash">{children}</div>
  </div>
)

export const Sample = () => <span className="rounded border border-charcoal/20 px-1.5 py-0.5 text-xs text-ash">Sample</span>
