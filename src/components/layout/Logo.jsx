export default function Logo({ className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2.5 leading-none ${className}`}>
      <svg viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className="size-11 shrink-0 text-gold">
        <path d="M4 41V18L22 4l18 14v23H28V25l-6-5-6 5v16z" />
        <path d="M10 41V21l12-9.5" strokeWidth="1.2" />
      </svg>
      <span className="flex flex-col">
        <span className="font-serif text-[1.5rem] tracking-[0.06em]">SOLANKI</span>
        <span className="mt-1.5 text-[0.8125rem] tracking-[0.24em] opacity-85">Studio</span>
      </span>
    </span>
  )
}
