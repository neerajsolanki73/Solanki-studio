import { useEffect, useState } from 'react'
import { site } from '@/data/site'

const read = () => {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-GB', { timeZone: site.timeZone, hour: '2-digit', minute: '2-digit', hourCycle: 'h23', weekday: 'short' })
      .formatToParts(new Date())
      .map((p) => [p.type, p.value]),
  )
  const weekend = parts.weekday === 'Sat' || parts.weekday === 'Sun'
  const hour = Number(parts.hour)
  return { time: `${parts.hour}:${parts.minute}`, open: !weekend && hour >= 9 && hour < 18 }
}

/** Tells overseas clients whether anyone is at the studio right now. */
export default function StudioClock() {
  const [now, setNow] = useState(read)
  useEffect(() => {
    const id = setInterval(() => setNow(read()), 15_000)
    return () => clearInterval(id)
  }, [])
  return (
    <span className="tabular-nums">
      It is {now.time} in {site.city}, {now.open ? 'and we are at the studio.' : 'and the studio is closed.'}
    </span>
  )
}
