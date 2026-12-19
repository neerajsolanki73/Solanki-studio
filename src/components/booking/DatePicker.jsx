import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { formatDay, toDateKey } from '@/utils/format'

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

/** Month calendar. `isOpen(key, date)` decides which days can be chosen. */
export default function DatePicker({ value, onChange, min, max, isOpen, describedBy }) {
  const [month, setMonth] = useState(() => new Date(min.getFullYear(), min.getMonth(), 1))
  const days = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate()
  const offset = (month.getDay() + 6) % 7
  const go = (by) => setMonth(new Date(month.getFullYear(), month.getMonth() + by, 1))
  const index = (d) => d.getFullYear() * 12 + d.getMonth()
  const arrow = 'grid size-11 place-items-center rounded-full transition-colors not-disabled:hover:bg-sand disabled:opacity-30'

  return (
    <div role="group" aria-label="Preferred date" aria-describedby={describedBy} className="rounded-lg border border-charcoal/25 bg-surface p-3 sm:p-5">
      <div className="mb-3 flex items-center justify-between">
        <button type="button" aria-label="Previous month" disabled={index(month) <= index(min)} onClick={() => go(-1)} className={arrow}><ChevronLeft className="size-5" strokeWidth={1.6} /></button>
        <p aria-live="polite" className="font-medium">{month.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</p>
        <button type="button" aria-label="Next month" disabled={index(month) >= index(max)} onClick={() => go(1)} className={arrow}><ChevronRight className="size-5" strokeWidth={1.6} /></button>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center">
        {WEEKDAYS.map((d) => <span key={d} aria-hidden="true" className="pb-1 text-sm text-ash">{d}</span>)}
        {Array.from({ length: offset }, (_, i) => <span key={`gap-${i}`} />)}
        {Array.from({ length: days }, (_, i) => {
          const date = new Date(month.getFullYear(), month.getMonth(), i + 1)
          const key = toDateKey(date)
          const open = isOpen(key, date)
          const selected = key === value
          return (
            <button
              key={key}
              type="button"
              disabled={!open}
              aria-pressed={selected}
              aria-label={`${formatDay(key)}${open ? '' : ', not available'}`}
              onClick={() => onChange(key)}
              className={`mx-auto grid aspect-square w-full max-w-11 place-items-center rounded-full text-[0.9375rem] tabular-nums transition-colors ${selected ? 'bg-gold font-medium text-ink' : open ? 'hover:bg-sand' : 'cursor-not-allowed text-ash/55 line-through'}`}
            >
              {i + 1}
            </button>
          )
        })}
      </div>
    </div>
  )
}
