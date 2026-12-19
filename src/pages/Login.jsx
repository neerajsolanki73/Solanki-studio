import { Link, Navigate, useLocation } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import AuthShell from '@/components/layout/AuthShell'
import Button from '@/components/common/Button'
import Field, { FormError } from '@/components/common/Field'
import { useAuth } from '@/context/AuthContext'
import { DEMO_ACCOUNTS } from '@/data/seeds'
import { useSeo } from '@/hooks/useSeo'
import { dashboardFor } from '@/routes/RequireRole'
import { loginSchema } from '@/utils/schemas'

export default function Login() {
  useSeo({ title: 'Log In', noindex: true })
  const { user, login } = useAuth()
  const from = useLocation().state?.from
  const { register, handleSubmit, reset, setError, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(loginSchema), defaultValues: { email: '', password: '' } })

  if (user) return <Navigate to={from ?? dashboardFor(user)} replace />

  const submit = (values) => login(values).catch((err) => setError('root', { message: err.message }))

  return (
    <AuthShell title="Welcome back" text="Log in to follow your project and your consultations.">
      <form noValidate onSubmit={handleSubmit(submit)} className="space-y-5">
        <Field label="Email" type="email" autoComplete="username" error={errors.email} {...register('email')} />
        <Field label="Password" type="password" autoComplete="current-password" error={errors.password} {...register('password')} />
        <FormError>{errors.root?.message}</FormError>
        <Button type="submit" disabled={isSubmitting} className="w-full">{isSubmitting ? 'Logging in' : 'Log in'}</Button>
      </form>
      <p className="mt-6">New here? <Link to="/register" className="link-line">Create an account</Link></p>
      <div className="mt-8 rounded-lg border border-bronze/50 bg-sand p-5">
        <h2 className="!font-sans text-base !font-medium">Demo login</h2>
        <p className="mt-1 text-[0.9375rem] text-ash">Accounts exist only in this browser and do not protect real data. Fill in a ready-made one:</p>
        <div className="mt-4 flex flex-wrap gap-2.5">
          <Button variant="outline" size="sm" onClick={() => reset(DEMO_ACCOUNTS.client)}>Demo client</Button>
          <Button variant="outline" size="sm" onClick={() => reset(DEMO_ACCOUNTS.admin)}>Demo admin</Button>
        </div>
      </div>
    </AuthShell>
  )
}
