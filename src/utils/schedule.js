import { site } from '@/data/site'
import { isTaken } from './submit'

// Consultation hours, in studio time. Change them here.
export const SLOTS = ['09:00', '10:30', '12:00', '14:00', '15:30', '17:00']
const DAYS_AHEAD = 90

/** First and last day that can be booked: tomorrow until ninety days from now, in studio time. */
export function bookingWindow() {
  const [y, m, d] = new Intl.DateTimeFormat('en-CA', { timeZone: site.timeZone }).format(new Date()).split('-').map(Number)
  return { min: new Date(y, m - 1, d + 1), max: new Date(y, m - 1, d + DAYS_AHEAD) }
}

export function isDateOpen(bookings, key, date, { min, max }) {
  const weekend = date.getDay() === 0 || date.getDay() === 6
  return !weekend && date >= min && date <= max && SLOTS.some((time) => !isTaken(bookings, key, time))
}
