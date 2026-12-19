import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Check, RotateCcw } from 'lucide-react'
import Button from '@/components/common/Button'
import Field from '@/components/common/Field'
import { SQFT_PER_SQM, budgetTiers, completePackage, designStyles, extras, roomTypes } from '@/data/pricing'
import { areaError, budgetBand, defaultSelection, estimate, usd } from '@/utils/estimate'

const labels = (list) => list.map((item) => item.label)
const has = (list, value) => labels(list).includes(value)

/** Reads ?room&style&area, which the short calculator on the home page passes on. */
const fromParams = (params) => ({
  ...defaultSelection,
  room: has(roomTypes, params.get('room')) ? params.get('room') : defaultSelection.room,
  style: has(designStyles, params.get('style')) ? params.get('style') : defaultSelection.style,
  area: Number(params.get('area')) > 0 ? params.get('area') : defaultSelection.area,
})

function Choices({ legend, options, value, onChange, columns }) {
  return (
    <fieldset>
      <legend className="mb-3 text-lg font-medium">{legend}</legend>
      <div className={`grid gap-2.5 ${columns}`}>
        {options.map((o) => (
          <label key={o} className="relative flex min-h-12 cursor-pointer items-center justify-center rounded-lg border border-charcoal/25 bg-surface px-3 py-2 text-center text-[0.9375rem] leading-tight transition-colors hover:border-bronze has-checked:border-gold has-checked:bg-gold has-checked:text-ink has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-bronze">
            <input type="radio" name={legend} checked={value === o} onChange={() => onChange(o)} className="absolute inset-0 cursor-pointer opacity-0" />
            {o}
          </label>
        ))}
      </div>
    </fieldset>
  )
}

function Tick({ label, note, checked, disabled, onChange }) {
  return (
    <label className={`relative flex min-h-13 items-center gap-3 rounded-lg border border-charcoal/25 bg-surface px-4 py-2.5 text-[0.9375rem] transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-bronze ${disabled ? 'opacity-70' : 'cursor-pointer hover:border-bronze'}`}>
      <input type="checkbox" checked={checked} disabled={disabled} onChange={onChange} className="peer absolute inset-0 opacity-0" />
      <span aria-hidden="true" className="grid size-5.5 shrink-0 place-items-center rounded border border-charcoal/40 text-transparent peer-checked:border-gold peer-checked:bg-gold peer-checked:text-ink"><Check className="size-4" strokeWidth={2.4} /></span>
      <span>{label}{note && <span className="block text-sm text-ash">{note}</span>}</span>
    </label>
  )
}

export default function EstimateForm() {
  const [params] = useSearchParams()
  const [form, setForm] = useState(() => fromParams(params))
  const [result, setResult] = useState(() => estimate(fromParams(params)))
  const [announce, setAnnounce] = useState('')
  const error = areaError(form)

  // Choices update the range at once. An unfinished area keeps the last valid range.
  const update = (changes) => {
    const next = { ...form, ...changes }
    setForm(next)
    if (!areaError(next)) setResult(estimate(next))
  }
  const switchUnit = (unit) => {
    if (unit === form.unit) return
    const area = Number(form.area)
    update({ unit, area: area > 0 ? String(Math.round(unit === 'm²' ? area / SQFT_PER_SQM : area * SQFT_PER_SQM)) : form.area })
  }
  const toggle = (label) => update({ options: form.options.includes(label) ? form.options.filter((o) => o !== label) : [...form.options, label] })
  const reset = () => {
    setForm(defaultSelection)
    setResult(estimate(defaultSelection))
    setAnnounce('Calculator reset.')
  }
  const calculate = (e) => {
    e.preventDefault()
    if (error) return document.getElementById('area').focus()
    setAnnounce(`Estimated budget ${usd(result.low)} to ${usd(result.high)}.`)
    document.getElementById('result').scrollIntoView({ behavior: 'smooth', block: 'nearest' })
  }

  const quote = new URLSearchParams({
    room: form.room, style: form.style, area: form.area, unit: form.unit, budget: budgetBand(result.high),
    note: `Calculator estimate: ${usd(result.low)} to ${usd(result.high)} for a ${form.room.toLowerCase()}, ${form.tier} level${form.complete ? `, ${completePackage.label}` : form.options.length ? `, with ${form.options.join(', ').toLowerCase()}` : ''}.`,
  })

  return (
    <form noValidate onSubmit={calculate} className="shell grid gap-x-14 gap-y-14 py-16 md:py-24 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:items-start">
      <div className="space-y-10">
        <Choices legend="Room type" options={labels(roomTypes)} value={form.room} onChange={(room) => update({ room })} columns="grid-cols-2 sm:grid-cols-4" />
        <Choices legend="Design style" options={labels(designStyles)} value={form.style} onChange={(style) => update({ style })} columns="grid-cols-2 sm:grid-cols-3" />
        <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2">
          <div>
            <p className="mb-3 text-lg font-medium">Area</p>
            <div className="flex items-start gap-2.5">
              <Field id="area" label={<span className="sr-only">Area in {form.unit}</span>} inputMode="numeric" value={form.area} onChange={(e) => update({ area: e.target.value })} error={error} className="flex-1 [&>label]:mb-0" />
              <div role="group" aria-label="Unit" className="flex overflow-hidden rounded-lg border border-charcoal/30">
                {['sq ft', 'm²'].map((unit) => (
                  <button key={unit} type="button" aria-pressed={form.unit === unit} onClick={() => switchUnit(unit)} className={`min-h-11.5 px-4 text-[0.9375rem] transition-colors focus-visible:-outline-offset-3 ${form.unit === unit ? 'bg-gold text-ink' : 'bg-surface hover:bg-sand'}`}>{unit}</button>
                ))}
              </div>
            </div>
          </div>
          <Choices legend="Finish level" options={labels(budgetTiers)} value={form.tier} onChange={(tier) => update({ tier })} columns="grid-cols-3" />
        </div>
        <fieldset>
          <legend className="mb-3 text-lg font-medium">What should it include?</legend>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {extras.map((e) => <Tick key={e.label} label={e.label} checked={form.complete || form.options.includes(e.label)} disabled={form.complete} onChange={() => toggle(e.label)} />)}
            <div className="sm:col-span-2"><Tick label={completePackage.label} note={`Everything above, with ${completePackage.discount * 100}% off these items`} checked={form.complete} onChange={() => update({ complete: !form.complete })} /></div>
          </div>
        </fieldset>
      </div>

      <div id="result" className="on-dark scroll-mt-24 rounded-lg bg-charcoal p-6 text-ivory sm:p-9 lg:sticky lg:top-24">
        <h2 className="!font-sans text-lg !font-medium">Estimated budget</h2>
        <p className="mt-2 font-serif text-[clamp(1.6rem,2.9vw,2.6rem)] leading-tight text-gold lining-nums tabular-nums">{usd(result.low)} – {usd(result.high)}</p>
        <table className="mt-6 w-full text-[0.9375rem] tabular-nums">
          <caption className="sr-only">Cost breakdown</caption>
          <thead><tr className="border-b border-ivory/25 text-left text-sm text-ivory/75"><th scope="col" className="py-2 font-normal">Item</th><th scope="col" className="py-2 text-right font-normal">From</th><th scope="col" className="py-2 pl-3 text-right font-normal">To</th></tr></thead>
          <tbody>
            {result.lines.map((line) => <tr key={line.label} className="border-b border-ivory/12"><th scope="row" className="py-2.5 pr-3 text-left font-normal">{line.label}</th><td className="text-right">{usd(line.low)}</td><td className="pl-3 text-right">{usd(line.high)}</td></tr>)}
          </tbody>
        </table>
        <p className="mt-5 text-[0.9375rem] text-ivory/85">This is an approximate range, not a final quotation. The price depends on the condition of the space, the materials you choose and the location.</p>
        <p className="sr-only" role="status">{announce}</p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Button type="submit" variant="ghost" className="flex-1">Calculate</Button>
          <Button variant="ghost" onClick={reset} className="flex-1"><RotateCcw className="size-4" strokeWidth={1.7} aria-hidden="true" /> Reset</Button>
          <Button to={error ? undefined : `/booking?${quote}`} disabled={Boolean(error) || undefined} arrow className="w-full">Get a Quote</Button>
        </div>
      </div>
    </form>
  )
}
