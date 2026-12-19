import { site } from '@/data/site'

// Drawn here because lucide-react no longer ships brand marks.
const paths = {
  Facebook: <path d="M14 21v-7.5h2.6l.5-3.2H14V8.4c0-1 .4-1.7 1.8-1.7h1.5V3.9A16 16 0 0 0 15 3.7c-2.5 0-4.1 1.5-4.1 4.2v2.4H8.1v3.2h2.8V21z" fill="currentColor" stroke="none" />,
  Instagram: <><rect x="3.5" y="3.5" width="17" height="17" rx="4.8" /><circle cx="12" cy="12" r="4" /><circle cx="17" cy="7" r="0.9" fill="currentColor" stroke="none" /></>,
  LinkedIn: <path d="M4 9.3h3.3V20H4zM5.7 4a1.9 1.9 0 1 1 0 3.8 1.9 1.9 0 0 1 0-3.8zM9.5 9.3h3.2v1.5c.5-.9 1.6-1.8 3.3-1.8 3.4 0 4 2.2 4 5.1V20h-3.3v-5.3c0-1.3 0-2.9-1.8-2.9s-2 1.4-2 2.8V20H9.5z" fill="currentColor" stroke="none" />,
  Pinterest: <path d="M12 3.2a8.8 8.8 0 0 0-3.3 17c-.1-.8-.1-1.900.1-2.700l1.100-4.600s-.3-.6-.3-1.400c0-1.300.8-2.300 1.700-2.300.8 0 1.200.6 1.200 1.300 0 .8-.5 2-.8 3.200-.2.9.5 1.700 1.400 1.700 1.700 0 2.900-2.200 2.900-4.700 0-2-1.300-3.400-3.700-3.400a4.200 4.200 0 0 0-4.400 4.300c0 .8.200 1.300.6 1.800.2.2.2.3.1.5l-.2.700c-.1.2-.2.3-.5.2-1.200-.5-1.800-1.900-1.800-3.400 0-2.500 2.100-5.600 6.300-5.600 3.400 0 5.600 2.400 5.600 5.100 0 3.500-1.900 6.100-4.800 6.100-1 0-1.900-.5-2.200-1.100l-.6 2.400c-.2.8-.6 1.500-1 2.100A8.800 8.800 0 1 0 12 3.200z" fill="currentColor" stroke="none" />,
  YouTube: <path fillRule="evenodd" d="M21.6 7.6c-.2-1-.9-1.700-1.900-1.900C18 5.300 12 5.300 12 5.300s-6 0-7.700.4c-1 .2-1.700.9-1.900 1.900C2 9.200 2 12 2 12s0 2.800.4 4.400c.2 1 .9 1.700 1.900 1.900 1.700.4 7.700.4 7.700.4s6 0 7.700-.4c1-.2 1.700-.9 1.900-1.900.4-1.600.4-4.400.4-4.400s0-2.800-.4-4.400zM10 15V9l5.200 3z" fill="currentColor" stroke="none" />,
}

export default function SocialIcons() {
  return (
    <ul className="flex">
      {site.socials.map((s) => (
        <li key={s.label}>
          <a href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} className="grid size-10 place-items-center text-gold transition-colors hover:text-ivory">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className="size-5">{paths[s.label]}</svg>
          </a>
        </li>
      ))}
    </ul>
  )
}
