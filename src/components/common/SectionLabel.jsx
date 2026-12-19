/** Small heading label with a bronze rule, as used across the home page. */
export default function SectionLabel({ children, trailing = false, className = '' }) {
  const rule = <span aria-hidden="true" className="h-px w-8 shrink-0 bg-bronze" />
  return (
    <p className={`flex items-center gap-3 text-[clamp(0.6875rem,3vw,0.8125rem)] font-medium tracking-[0.06em] uppercase ${className}`}>
      {rule}
      {children}
      {trailing && rule}
    </p>
  )
}
