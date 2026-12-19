import { useRef, useState } from 'react'
import Button from '@/components/common/Button'
import Field from '@/components/common/Field'
import PhotoPicker from '@/components/dashboard/PhotoPicker'

/*
 * Form built from a list of fields:
 * { key, label, type, required, options, hint, wide, library }
 * type: text (default), number, date, textarea, lines, select, toggle, photo, photos.
 * A "lines" field edits a list, one entry per line; `parse` and `format` can turn a line into an object.
 */
const asText = (list, format = String) => (list ?? []).map(format).join('\n')
const asList = (text, parse = (line) => line) => text.split('\n').map((line) => line.trim()).filter(Boolean).map(parse)

export default function RecordForm({ fields, record, validate, onSave, onCancel }) {
  const formRef = useRef(null)
  const [values, setValues] = useState(() =>
    Object.fromEntries(fields.map((f) => {
      const value = record?.[f.key] ?? f.initial
      if (f.type === 'lines') return [f.key, asText(value, f.format)]
      if (f.type === 'photos') return [f.key, value ?? []]
      if (f.type === 'toggle') return [f.key, value ?? true]
      return [f.key, value === undefined || value === null ? '' : String(value)]
    })),
  )
  const [errors, setErrors] = useState({})
  const set = (key, value) => setValues((v) => ({ ...v, [key]: value }))

  const submit = (e) => {
    e.preventDefault()
    const result = {}
    const found = {}
    for (const f of fields) {
      const value = values[f.key]
      if (f.required && !String(value).trim()) found[f.key] = `${f.label} is required.`
      if (f.type === 'number' && value !== '') {
        const n = Number(value)
        if (!Number.isFinite(n) || n < (f.min ?? -Infinity) || n > (f.max ?? Infinity)) found[f.key] = `Enter a number${f.min !== undefined ? ` from ${f.min} to ${f.max}` : ''}.`
        result[f.key] = n
      } else if (f.type === 'lines') result[f.key] = asList(value, f.parse)
      else result[f.key] = typeof value === 'string' ? value.trim() : value
      const problem = !found[f.key] && f.check?.(result[f.key])
      if (problem) found[f.key] = problem
    }
    Object.assign(found, Object.keys(found).length ? {} : validate?.(result, record))
    setErrors(found)
    if (!Object.keys(found).length) return onSave(result)
    requestAnimationFrame(() => (formRef.current?.querySelector('[aria-invalid]') ?? formRef.current?.querySelector('details'))?.focus())
  }

  return (
    <form ref={formRef} noValidate onSubmit={submit}>
      <div className="grid gap-5 sm:grid-cols-2">
        {fields.map((f) => {
          const wide = f.wide || ['textarea', 'lines', 'photo', 'photos'].includes(f.type) ? 'sm:col-span-2' : ''
          if (f.type === 'photo' || f.type === 'photos') return <div key={f.key} className="min-w-0 sm:col-span-2"><PhotoPicker label={f.label} multiple={f.type === 'photos'} library={f.library} value={values[f.key]} onChange={(v) => set(f.key, v)} error={errors[f.key]} /></div>
          if (f.type === 'toggle') {
            return (
              <label key={f.key} className={`flex min-h-12 items-center gap-3 self-end ${wide}`}>
                <input type="checkbox" checked={values[f.key]} onChange={(e) => set(f.key, e.target.checked)} className="size-5 accent-[#9b8064]" />{f.label}
              </label>
            )
          }
          const multiline = f.type === 'textarea' || f.type === 'lines'
          return (
            <Field
              key={f.key}
              as={multiline ? 'textarea' : f.type === 'select' ? 'select' : 'input'}
              type={f.type === 'date' ? 'date' : multiline || f.type === 'select' ? undefined : 'text'}
              inputMode={f.type === 'number' ? 'numeric' : undefined}
              rows={multiline ? 4 : undefined}
              label={f.required ? f.label : `${f.label} (optional)`}
              options={typeof f.options === 'function' ? f.options() : f.options}
              placeholder={f.type === 'select' ? 'Choose' : undefined}
              hint={f.hint}
              value={values[f.key]}
              onChange={(e) => set(f.key, e.target.value)}
              error={errors[f.key]}
              className={wide}
            />
          )
        })}
      </div>
      <div className="mt-8 flex flex-wrap justify-end gap-3">
        <Button variant="outline" size="sm" onClick={onCancel}>Cancel</Button>
        <Button type="submit" size="sm">Save</Button>
      </div>
    </form>
  )
}
