import { Link, Navigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import AuthShell from '@/components/layout/AuthShell'
import Button from '@/components/common/Button'
import Field, { FormError } from '@/components/common/Field'
import { useAuth } from '@/context/AuthContext'
import { useSeo } from '@/hooks/useSeo'
import { dashboardFor } from '@/routes/RequireRole'
import { countries, registerSchema } from '@/utils/schemas'

export default function Register() {
  useSeo({ title: 'Create an Account', noindex: true })
  const auth = useAuth()
  const { register, handleSubmit, setError, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: '', email: '', phone: '', country: '', password: '', confirm: '' },
  })
  if (auth.user) return <Navigate to={dashboardFor(auth.user)} replace />

  const submit = (values) => auth.register(values).catch((err) => setError('root', { message: err.message }))

  return (
    <AuthShell title="Create your account" text="Demo account: it is stored in this browser only, so please do not use a real password.">
      <form noValidate onSubmit={handleSubmit(submit)} className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" autoComplete="name" className="sm:col-span-2" error={errors.name} {...register('name')} />
        <Field label="Email" type="email" autoComplete="username" className="sm:col-span-2" error={errors.email} {...register('email')} />
        <Field label="Phone number" type="tel" autoComplete="tel" placeholder="+1 212 555 0142" error={errors.phone} {...register('phone')} />
        <Field as="select" label="Country" placeholder="Choose a country" options={countries} error={errors.country} {...register('country')} />
        <Field label="Password" type="password" autoComplete="new-password" hint="At least 8 characters and a number" error={errors.password} {...register('password')} />
        <Field label="Repeat password" type="password" autoComplete="new-password" error={errors.confirm} {...register('confirm')} />
        <div className="space-y-5 sm:col-span-2">
          <FormError>{errors.root?.message}</FormError>
          <Button type="submit" disabled={isSubmitting} className="w-full">{isSubmitting ? 'Creating your account' : 'Create account'}</Button>
        </div>
      </form>
      <p className="mt-6">Already have an account? <Link to="/login" className="link-line">Log in</Link></p>
    </AuthShell>
  )
}
