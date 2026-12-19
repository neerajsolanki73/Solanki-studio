import { useId } from 'react'
import { ChevronDown } from 'lucide-react'

export const inputClass =
  'block w-full min-h-12 rounded-lg border bg-surface px-4 py-2.5 text-text transition-colors placeholder:text-ash hover:border-bronze focus:border-bronze focus:outline-2 focus:outline-offset-0 focus:outline-bronze/40'

/**
 * Label, control and error message in one. `as` is "input", "select" or "textarea".
 * Works with react-hook-form: <Field label="Email" error={errors.email} {...register('email')} />
 */
export default function Field({ label, as: Tag = 'input', error, hint, options, placeholder, compact = false, className = '', ...props }) {
  const id = useId()
  const message = typeof error === 'string' ? error : error?.message
  const control = {
    id: props.id ?? id,
    'aria-invalid': message ? true : undefined,
    'aria-describedby': message || hint ? `${id}-note` : undefined,
    className: `${inputClass} ${message ? 'border-error' : 'border-charcoal/30'} ${Tag === 'select' ? (compact ? 'appearance-none !pr-7 !pl-3 text-[0.9375rem]' : 'appearance-none pr-11') : ''}`,
    ...props,
  }
  return (
    <div className={className}>
      <label htmlFor={props.id ?? id} className="mb-1.5 block text-[0.9375rem]">{label}</label>
      {Tag === 'select' ? (
        <div className="relative">
          <select {...control}>
            {placeholder && <option value="">{placeholder}</option>}
            {options.map((o) => {
              const [value, text] = Array.isArray(o) ? o : [o, o]
              return <option key={value} value={value}>{text}</option>
            })}
          </select>
          <ChevronDown aria-hidden="true" className={`pointer-events-none absolute top-1/2 ${compact ? 'right-2.5' : 'right-4'} size-4 -translate-y-1/2 text-ash`} strokeWidth={1.6} />
        </div>
      ) : (
        <Tag placeholder={placeholder} {...control} />
      )}
      {(message || hint) && <p id={`${id}-note`} className={`mt-1.5 text-sm ${message ? 'text-error' : 'text-ash'}`}>{message || hint}</p>}
    </div>
  )
}

/** Form-level error, announced when it appears. */
export const FormError = ({ children }) =>
  children ? <p role="alert" className="rounded-lg border border-error/50 bg-error/8 px-4 py-3 text-[0.9375rem] text-error">{children}</p> : null
