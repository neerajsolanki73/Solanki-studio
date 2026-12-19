import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Button from '@/components/common/Button'
import Field from '@/components/common/Field'
import Photo from '@/components/common/Photo'
import { designStyles, roomTypes } from '@/data/pricing'
import { areaError, defaultSelection, estimate, usd } from '@/utils/estimate'

/** Short calculator for the home page. The full one is at /calculator. */
export default function QuickEstimate() {
  const [form, setForm] = useState(defaultSelection)
  const [shown, setShown] = useState(defaultSelection)
  const [error, setError] = useState('')
  const result = estimate(shown)
  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value })

  const calculate = (e) => {
    e.preventDefault()
    const problem = areaError(form)
    setError(problem)
    if (!problem) setShown(form)
  }
  const query = new URLSearchParams({ room: shown.room, style: shown.style, area: shown.area })

  return (
    <div className="grid h-full gap-6 sm:grid-cols-[1.35fr_1fr] xl:gap-5">
      <form noValidate onSubmit={calculate} className="flex flex-col">
        <h2 className="!font-sans text-[1.35rem] !font-medium tracking-[-0.01em]">Budget Calculator</h2>
        <p className="mt-1 max-w-[16rem] text-[0.9375rem] leading-snug text-ash">Get an estimated cost for your dream space</p>
        <div className="mt-5 grid grid-cols-2 gap-x-3 gap-y-4">
          <Field as="select" compact label="Room Type" value={form.room} onChange={set('room')} options={roomTypes.map((r) => r.label)} />
          <Field as="select" compact label="Design Style" value={form.style} onChange={set('style')} options={designStyles.map((s) => s.label)} />
          <Field label="Area (sq ft)" inputMode="numeric" value={form.area} onChange={set('area')} error={error} className="col-span-2" />
        </div>
        <Button type="submit" arrow className="mt-5 !rounded-lg">Calculate Now</Button>
      </form>
      <div className="relative flex min-h-64 flex-col overflow-hidden rounded-lg bg-sand">
        <div className="relative z-10 px-4 pt-7 pb-4 text-center" aria-live="polite">
          <p className="text-[0.9375rem]">Estimated Budget</p>
          <motion.p key={`${result.low}-${result.high}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="mt-1 font-serif text-[1.4rem] leading-tight lining-nums tabular-nums 2xl:text-[1.6rem]">
            {usd(result.low)} – {usd(result.high)}
          </motion.p>
          <span aria-hidden="true" className="mx-auto mt-3 block h-px w-10 bg-bronze" />
          <p className="mt-3 text-sm leading-snug text-ash">Approximate. Not a final quotation.</p>
          <Link to={`/calculator?${query}`} className="link-line mt-2 inline-block text-[0.9375rem]">See the breakdown</Link>
        </div>
        <Photo name="ivoire-family" alt="" sizes="(min-width: 80rem) 30vw, 100vw" className="min-h-32 flex-1" />
      </div>
    </div>
  )
}
