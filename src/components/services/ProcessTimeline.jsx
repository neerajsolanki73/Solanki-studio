import { motion } from 'framer-motion'
import { processPhases } from '@/data/studio'

const TOTAL = 12
const pct = (months) => `${(months / TOTAL) * 100}%`
const range = ({ start, end }) => {
  const first = Math.floor(start) + 1
  const last = Math.ceil(end)
  return first === last ? `Month ${first}` : `Months ${first} to ${last}`
}

/** The design process drawn as a real twelve-month programme with overlapping phases. */
export default function ProcessTimeline() {
  return (
    <ol className="border-t border-charcoal/15">
      {processPhases.map((phase, i) => (
        <li key={phase.title} className="grid gap-x-10 gap-y-3 border-b border-charcoal/15 py-7 lg:grid-cols-12 lg:items-center lg:py-8">
          <div className="flex items-baseline justify-between gap-4 lg:col-span-3 lg:block">
            <h3 className="display-sm">{phase.title}</h3>
            <p className="text-sm whitespace-nowrap text-bronze-deep lg:mt-1">{range(phase)}</p>
          </div>
          <p className="text-ash lg:col-span-4">{phase.text}</p>
          <div
            aria-hidden="true"
            className="relative mt-2 h-2.5 bg-sand lg:col-span-5 lg:mt-0 lg:h-9 lg:bg-[linear-gradient(to_right,rgb(36_33_30/0.1)_1px,transparent_1px)] lg:bg-[size:calc(100%/12)_100%]"
          >
            <motion.div
              className="absolute inset-y-0 origin-left bg-bronze"
              style={{ left: pct(phase.start), width: pct(phase.end - phase.start) }}
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: '0px 0px -10% 0px' }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.1 + i * 0.04 }}
            />
          </div>
        </li>
      ))}
    </ol>
  )
}
