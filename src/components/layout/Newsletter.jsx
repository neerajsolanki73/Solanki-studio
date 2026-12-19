import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Check, Send } from 'lucide-react'
import { newsletterSchema } from '@/utils/schemas'
import { db } from '@/utils/store'

export default function Newsletter() {
  const [done, setDone] = useState('')
  const { register, handleSubmit, setError, formState: { errors } } = useForm({ resolver: zodResolver(newsletterSchema), defaultValues: { email: '' } })

  const submit = ({ email }) => {
    try {
      const known = db.list('subscribers').some((s) => s.email === email.toLowerCase())
      if (!known) db.create('subscribers', { email: email.toLowerCase() })
      setDone(known ? 'You are already on the list.' : 'Thank you. You are on the list.')
    } catch (err) {
      setError('email', { message: err.message })
    }
  }

  return (
    <div>
      <h2 className="!font-sans !text-base !font-medium">Subscribe to our Newsletter</h2>
      <p className="mt-2 text-sm text-ivory/80">Get the latest design trends and updates.</p>
      {done ? (
        <p role="status" className="mt-4 flex items-center gap-2 text-gold"><Check className="size-4.5" strokeWidth={1.8} aria-hidden="true" />{done}</p>
      ) : (
        <form noValidate onSubmit={handleSubmit(submit)} className="mt-4">
          <div className="flex overflow-hidden rounded-lg border border-gold/60 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-gold">
            <input type="email" autoComplete="email" placeholder="Your email address" aria-label="Email address" aria-invalid={errors.email ? true : undefined} aria-describedby="newsletter-error" {...register('email')} className="min-h-12 min-w-0 flex-1 bg-transparent px-4 !outline-none placeholder:text-ivory/65" />
            <button type="submit" aria-label="Subscribe" className="grid w-13 shrink-0 place-items-center bg-gold text-ink transition-colors hover:bg-[#dabb86]"><Send className="size-4.5" strokeWidth={1.7} /></button>
          </div>
          <p id="newsletter-error" role="alert" className="mt-2 text-sm text-[#eb9c86]">{errors.email?.message}</p>
        </form>
      )}
    </div>
  )
}
