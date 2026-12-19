import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import BookingSuccess from '@/components/booking/BookingSuccess'
import Button from '@/components/common/Button'
import DatePicker from '@/components/booking/DatePicker'
import Field, { FormError } from '@/components/common/Field'
import { useAuth } from '@/context/AuthContext'
import { designStyles, packages } from '@/data/pricing'
import { formatTime } from '@/utils/format'
import { SLOTS, bookingWindow, isDateOpen } from '@/utils/schedule'
import { bookingSchema, budgets, countries, projectTypes } from '@/utils/schemas'
import { useCollection } from '@/utils/store'
import { isTaken, submitBooking } from '@/utils/submit'

const ROOM_TO_TYPE = { 'Commercial Office': 'Commercial interior', 'Luxury Villa': 'Luxury villa' }
const styles = designStyles.map((s) => s.label)
const oneOf = (list, value) => (list.includes(value) ? value : '')

/** Fills in what other pages already know: service, project, package or estimate. */
function startValues(params, user, projects) {
  const room = params.get('room')
  const project = projects.find((p) => p.slug === params.get('project'))
  const chosen = packages.find((p) => p.id === params.get('package'))
  const description = [
    project && `I saw ${project.title} and would like to talk about something similar.`,
    chosen && `I am interested in the ${chosen.name} package.`,
    params.get('note'),
  ].filter(Boolean).join(' ')
  return {
    name: user?.name ?? '',
    email: user?.email ?? '',
    phone: user?.phone ?? '',
    country: oneOf(countries, user?.country),
    projectType: oneOf(projectTypes, params.get('type')) || (room ? (ROOM_TO_TYPE[room] ?? 'Residential interior') : ''),
    location: '',
    area: Number(params.get('area')) > 0 ? params.get('area') : '',
    areaUnit: params.get('unit') === 'm²' ? 'm²' : 'sq ft',
    budget: oneOf(budgets, params.get('budget')),
    style: oneOf(styles, params.get('style')),
    date: '',
    time: '',
    description,
  }
}

export default function BookingForm() {
  const [params] = useSearchParams()
  const { user } = useAuth()
  const bookings = useCollection('bookings')
  const projects = useCollection('projects')
  const [saved, setSaved] = useState(null)
  const [range] = useState(bookingWindow)
  const { register, handleSubmit, setValue, setError, setFocus, watch, reset, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(bookingSchema),
    defaultValues: startValues(params, user, projects),
    shouldFocusError: false,
  })
  const [date, time] = watch(['date', 'time'])

  const submit = async (values) => {
    try {
      setSaved(await submitBooking(values, user?.id))
      window.scrollTo({ top: 0 })
    } catch (err) {
      if (err.field === 'time') setValue('time', '')
      setError(err.field ?? 'root', { message: err.message })
    }
  }
  // Date and time are buttons, so the form cannot focus them by itself.
  const onInvalid = (found) => {
    const first = Object.keys(bookingSchema.shape).find((key) => found[key])
    if (first === 'date' || first === 'time') document.getElementById('when').scrollIntoView({ behavior: 'smooth', block: 'center' })
    else setFocus(first)
  }

  if (saved) {
    return (
      <BookingSuccess
        booking={saved}
        loggedIn={Boolean(user)}
        onAgain={() => {
          setSaved(null)
          reset(startValues(new URLSearchParams(), user, projects))
        }}
      />
    )
  }

  const heading = 'display-md mb-6'
  return (
    <form noValidate onSubmit={handleSubmit(submit, onInvalid)} className="min-w-0 space-y-14">
      <fieldset className="min-w-0">
        <legend className={heading}>About you</legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="Full name" autoComplete="name" error={errors.name} {...register('name')} />
          <Field label="Email" type="email" autoComplete="email" error={errors.email} {...register('email')} />
          <Field label="Phone number" type="tel" autoComplete="tel" placeholder="+1 212 555 0142" error={errors.phone} {...register('phone')} />
          <Field as="select" label="Country" placeholder="Choose a country" options={countries} error={errors.country} {...register('country')} />
        </div>
      </fieldset>

      <fieldset className="min-w-0">
        <legend className={heading}>Your project</legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field as="select" label="Project type" placeholder="Choose a type" options={projectTypes} error={errors.projectType} {...register('projectType')} />
          <Field label="Property location" placeholder="City or address" error={errors.location} {...register('location')} />
          <div className="flex items-start gap-2.5">
            <Field label="Project area" inputMode="numeric" className="min-w-0 flex-1" error={errors.area} {...register('area')} />
            <Field as="select" label="Unit" options={['sq ft', 'm²']} className="w-28 shrink-0" {...register('areaUnit')} />
          </div>
          <Field as="select" label="Estimated budget" placeholder="Choose a range" options={budgets} error={errors.budget} {...register('budget')} />
          <Field as="select" label="Design style" placeholder="Choose a style" options={styles} error={errors.style} {...register('style')} />
          <Field as="textarea" rows={5} label="Project description" placeholder="Tell us about the space and what you would like to change." className="sm:col-span-2" error={errors.description} {...register('description')} />
        </div>
      </fieldset>

      <fieldset id="when" className="min-w-0">
        <legend className={heading}>Date and time</legend>
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <DatePicker
              value={date}
              min={range.min}
              max={range.max}
              describedBy="date-error"
              isOpen={(key, day) => isDateOpen(bookings, key, day, range)}
              onChange={(key) => {
                setValue('date', key, { shouldValidate: true })
                if (time && isTaken(bookings, key, time)) setValue('time', '')
              }}
            />
            <p id="date-error" role="alert" className="mt-1.5 text-sm text-error">{errors.date?.message}</p>
          </div>
          <div>
            <p className="mb-3">{date ? 'Available times' : 'Choose a date to see the times'} <span className="block text-sm text-ash">New York time, forty minutes</span></p>
            <div role="group" aria-label="Preferred time" className="grid grid-cols-2 gap-2.5">
              {SLOTS.map((slot) => {
                const taken = Boolean(date) && isTaken(bookings, date, slot)
                const selected = slot === time
                return (
                  <button
                    key={slot}
                    type="button"
                    disabled={!date || taken}
                    aria-pressed={selected}
                    onClick={() => setValue('time', slot, { shouldValidate: true })}
                    className={`min-h-12 rounded-lg border px-2 text-[0.9375rem] tabular-nums transition-colors ${selected ? 'border-gold bg-gold font-medium text-ink' : 'border-charcoal/25 bg-surface not-disabled:hover:border-bronze disabled:cursor-not-allowed disabled:text-ash/70'}`}
                  >
                    {formatTime(slot)}{taken && <span className="block text-xs">Taken</span>}
                  </button>
                )
              })}
            </div>
            <p role="alert" className="mt-1.5 text-sm text-error">{errors.time?.message}</p>
          </div>
        </div>
      </fieldset>

      <div className="space-y-5">
        <FormError>{errors.root?.message}</FormError>
        <Button type="submit" disabled={isSubmitting} arrow={!isSubmitting} className="w-full sm:w-auto">{isSubmitting ? 'Sending your request' : 'Request this appointment'}</Button>
        <p className="max-w-[36rem] text-[0.9375rem] text-ash">This sends a request. The studio confirms every appointment before it is final.</p>
      </div>
    </form>
  )
}
