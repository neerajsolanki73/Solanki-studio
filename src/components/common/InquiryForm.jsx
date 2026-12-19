import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Check } from 'lucide-react'
import Button from '@/components/common/Button'
import Field, { FormError } from '@/components/common/Field'
import { budgets, inquirySchema, projectTypes, timelines } from '@/utils/schemas'
import { submitInquiry } from '@/utils/submit'

const empty = { name: '', email: '', phone: '', projectType: '', location: '', budget: '', timeline: '', message: '' }

export default function InquiryForm() {
  const [saved, setSaved] = useState(null)
  const { register, handleSubmit, setError, reset, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(inquirySchema), defaultValues: empty })

  const submit = async (values) => {
    try {
      setSaved(await submitInquiry(values))
      reset(empty)
    } catch (err) {
      setError('root', { message: err.message })
    }
  }

  if (saved) {
    return (
      <div role="status" className="rounded-lg bg-sand p-7 sm:p-12">
        <span className="grid size-14 place-items-center rounded-full bg-gold text-ink"><Check className="size-7" strokeWidth={1.8} aria-hidden="true" /></span>
        <h3 className="display-lg mt-6">Your message is saved</h3>
        <p className="mt-4 max-w-[34rem] text-lg text-ash">Thank you, {saved.name.split(' ')[0]}. Your reference is <strong className="font-medium whitespace-nowrap text-text">{saved.reference}</strong>.</p>
        {!import.meta.env.VITE_FORM_ENDPOINT && <p className="mt-3 text-sm text-ash">Demo site: the message is stored in this browser and no email is sent.</p>}
        <Button variant="outline" className="mt-8" onClick={() => setSaved(null)}>Send another message</Button>
      </div>
    )
  }

  return (
    <form noValidate onSubmit={handleSubmit(submit)} className="grid gap-5 sm:grid-cols-2">
      <Field label="Full name" autoComplete="name" error={errors.name} {...register('name')} />
      <Field label="Email" type="email" autoComplete="email" error={errors.email} {...register('email')} />
      <Field label="Phone number" type="tel" autoComplete="tel" placeholder="+1 212 555 0142" error={errors.phone} {...register('phone')} />
      <Field as="select" label="Project type" placeholder="Choose a type" options={projectTypes} error={errors.projectType} {...register('projectType')} />
      <Field label="Project location" placeholder="City or region" error={errors.location} {...register('location')} />
      <Field as="select" label="Budget" placeholder="Choose a range" options={budgets} error={errors.budget} {...register('budget')} />
      <Field as="select" label="Timeline" placeholder="Choose a timeline" options={timelines} error={errors.timeline} className="sm:col-span-2" {...register('timeline')} />
      <Field as="textarea" rows={6} label="Message" placeholder="Tell us about the space and what you have in mind." error={errors.message} className="sm:col-span-2" {...register('message')} />
      <div className="space-y-5 sm:col-span-2">
        <FormError>{errors.root?.message}</FormError>
        <Button type="submit" disabled={isSubmitting} arrow={!isSubmitting} className="w-full sm:w-auto">{isSubmitting ? 'Sending your message' : 'Send message'}</Button>
      </div>
    </form>
  )
}
