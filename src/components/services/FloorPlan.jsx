import { useState } from 'react'
import { motion } from 'framer-motion'

// Drawn at 50 units per meter: a 12 by 7 meter apartment, 84 m².
// Wall gaps are door openings. "Circulation" is the floor used only to get elsewhere.
const PLANS = {
  before: {
    label: 'Existing',
    circulation: 'M0 150H600V200H0Z',
    walls: [
      'M0 150H60M100 150H200M240 150H340M380 150H490M530 150H600',
      'M0 200H110M170 200H330M370 200H490M530 200H600',
      'M150 0V150M300 0V150M460 0V150',
      'M290 200V350M450 200V350',
    ],
    rooms: [
      [75, 70, 'Kitchen'], [225, 70, 'Dining'], [380, 70, 'Bedroom'], [530, 70, 'Bath'],
      [145, 282, 'Living'], [370, 282, 'Bedroom'], [525, 282, 'Box room'],
    ],
    figures: { corridor: '12 m²', living: '17 m²' },
    note: 'Seven small rooms on a twelve-meter corridor. The living room gets one window and the box room gets boxes.',
  },
  after: {
    label: 'Proposed',
    circulation: 'M330 150H400V230H330Z',
    storage: 'M318 0H330V150H318ZM318 230H330V350H318Z',
    walls: [
      'M330 0V165M330 215V350',
      'M330 150H345M385 150H600',
      'M400 150V170M400 210V230',
      'M330 230H345M385 230H600',
    ],
    rooms: [
      [160, 70, 'Kitchen'], [160, 172, 'Dining'], [160, 282, 'Living'],
      [465, 78, 'Main bedroom'], [500, 194, 'Bath'], [465, 294, 'Bedroom'],
    ],
    figures: { corridor: '2 m²', living: '46 m²' },
    note: 'One open room across the full depth of the building, with light from both sides. A storage wall replaces the box room.',
  },
}

export default function FloorPlan() {
  const [key, setKey] = useState('before')
  const plan = PLANS[key]

  return (
    <div>
      <div role="group" aria-label="Floor plan version" className="flex border border-charcoal/25">
        {Object.entries(PLANS).map(([k, p]) => (
          <button
            key={k}
            type="button"
            aria-pressed={k === key}
            onClick={() => setKey(k)}
            className={`flex-1 py-3 text-[0.9375rem] transition-colors duration-500 ${k === key ? 'bg-charcoal text-ivory' : 'hover:bg-ivory'}`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <svg viewBox="-12 -12 624 374" role="img" aria-label={`${plan.label} floor plan. ${plan.note}`} className="mt-6 w-full bg-ivory p-3 sm:p-6">
        <motion.g key={key} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
          <path d={plan.circulation} className="fill-gold/55" />
          {plan.storage && <path d={plan.storage} className="fill-bronze" />}
          {plan.walls.map((d) => (
            <motion.path
              key={d}
              d={d}
              fill="none"
              stroke="var(--color-charcoal)"
              strokeWidth="5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1, ease: 'easeInOut' }}
            />
          ))}
          {plan.rooms.map(([x, y, name], i) => (
            <text key={name + i} x={x} y={y} textAnchor="middle" className="fill-charcoal font-sans text-[23px] sm:text-[15px]">{name}</text>
          ))}
        </motion.g>
        <rect width="600" height="350" fill="none" stroke="var(--color-charcoal)" strokeWidth="9" />
        {/* Windows on the two long facades */}
        <path d="M40 0H110M190 0H260M345 0H425M500 0H560M60 350H230M340 350H410M490 350H560" stroke="var(--color-ivory)" strokeWidth="4" />
      </svg>

      <dl className="mt-6 grid grid-cols-2 gap-6">
        <div>
          <dt className="flex items-center gap-2.5 text-[0.9375rem] text-ash"><span className="size-3 bg-gold" />Corridor</dt>
          <dd className="display-md">{plan.figures.corridor}</dd>
        </div>
        <div>
          <dt className="text-[0.9375rem] text-ash">Main living space</dt>
          <dd className="display-md">{plan.figures.living}</dd>
        </div>
      </dl>
      <p className="mt-4 min-h-[5.5rem] text-ash sm:min-h-[3.5rem]" aria-live="polite">{plan.note}</p>
    </div>
  )
}
