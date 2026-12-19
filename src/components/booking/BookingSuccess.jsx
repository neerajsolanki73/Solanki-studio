import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import Button from '@/components/common/Button'
import FactList from '@/components/common/FactList'
import { formatDay, formatTime } from '@/utils/format'

/** Only rendered with a record that the database has already saved. */
export default function BookingSuccess({ booking, loggedIn, onAgain }) {
  const ref = useRef(null)
  useEffect(() => {
    ref.current.focus()
  }, [])
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
      <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 220, damping: 16, delay: 0.15 }} className="grid size-16 place-items-center rounded-full bg-gold text-ink"><Check className="size-8" strokeWidth={1.8} aria-hidden="true" /></motion.span>
      <h2 ref={ref} tabIndex={-1} className="display-lg mt-6 outline-none">Your request is saved</h2>
      <p className="mt-4 max-w-[36rem] text-lg text-ash">Thank you, {booking.name.split(' ')[0]}. The appointment is final once the studio confirms it. Keep this reference for any question.</p>
      <p className="mt-6 inline-block rounded-lg bg-sand px-5 py-3 text-xl font-medium tabular-nums" data-reference>{booking.reference}</p>
      <FactList
        className="mt-8 max-w-[36rem]"
        rows={[
          ['Date', formatDay(booking.date)],
          ['Time', `${formatTime(booking.time)}, New York`],
          ['Project', booking.projectType],
          ['Location', booking.location],
          ['Status', 'Waiting for confirmation'],
        ]}
      />
      {!import.meta.env.VITE_FORM_ENDPOINT && <p className="mt-5 text-sm text-ash">Demo site: the request is stored in this browser and no email is sent.</p>}
      <div className="mt-8 flex flex-wrap gap-3">
        {loggedIn ? <Button to="/account/bookings">See it in your dashboard</Button> : <Button to="/projects">Browse projects</Button>}
        <Button variant="outline" onClick={onAgain}>Book another time</Button>
      </div>
    </motion.div>
  )
}
