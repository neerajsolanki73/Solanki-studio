import { useState } from 'react'
import { Check, X } from 'lucide-react'
import Button from '@/components/common/Button'
import Photo, { photoAlt, photoLibrary } from '@/components/common/Photo'
import { inputClass } from '@/components/common/Field'

/** Choose one photo, or several with `multiple`, from the library or by web address. */
export default function PhotoPicker({ label, value, onChange, multiple = false, error, library = photoLibrary }) {
  const [url, setUrl] = useState('')
  const [urlError, setUrlError] = useState('')
  const chosen = multiple ? (value ?? []) : value ? [value] : []
  const toggle = (name) => {
    if (!multiple) return onChange(name)
    onChange(chosen.includes(name) ? chosen.filter((n) => n !== name) : [...chosen, name])
  }
  const addUrl = () => {
    if (!/^https:\/\/\S+$/.test(url.trim())) return setUrlError('Enter a full address that starts with https://')
    setUrlError('')
    setUrl('')
    if (!chosen.includes(url.trim())) toggle(url.trim())
  }
  return (
    <fieldset className="min-w-0">
      <legend className="mb-1.5 text-[0.9375rem]">{label}</legend>
      {chosen.length > 0 && (
        <ul className="mb-3 flex flex-wrap gap-2">
          {chosen.map((name) => (
            <li key={name} className="relative">
              <Photo name={name} sizes="10rem" className="h-18 w-26 rounded" />
              {multiple && <button type="button" aria-label={`Remove ${photoAlt(name)}`} onClick={() => toggle(name)} className="absolute top-1 right-1 grid size-7 place-items-center rounded-full bg-[#171512]/85 text-[#f7f3ed]"><X className="size-4" /></button>}
            </li>
          ))}
        </ul>
      )}
      <details className="rounded-lg border border-charcoal/30 bg-surface">
        <summary className="min-h-12 px-4 py-3 text-[0.9375rem]">{multiple ? 'Add or remove photos' : 'Choose a photo'}</summary>
        <div className="border-t border-charcoal/15 p-3">
          <div className="grid max-h-64 grid-cols-3 gap-2 overflow-y-auto p-1 sm:grid-cols-5">
            {library.map((name) => {
              const on = chosen.includes(name)
              return (
                <button key={name} type="button" aria-pressed={on} aria-label={photoAlt(name)} onClick={() => toggle(name)} className="relative rounded focus-visible:outline-offset-1">
                  <Photo name={name} alt="" sizes="10rem" className={`aspect-[4/3] rounded ${on ? 'ring-3 ring-gold' : ''}`} />
                  {on && <span className="absolute top-1 right-1 grid size-5 place-items-center rounded-full bg-gold text-ink"><Check className="size-3.5" strokeWidth={2.6} /></span>}
                </button>
              )
            })}
          </div>
          <div className="mt-3 flex gap-2">
            <input type="url" aria-label="Photo web address" placeholder="or https://… address" value={url} onChange={(e) => setUrl(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addUrl())} className={`${inputClass} min-w-0 flex-1 border-charcoal/30`} />
            <Button variant="outline" size="sm" onClick={addUrl}>Use</Button>
          </div>
          {urlError && <p role="alert" className="mt-1.5 text-sm text-error">{urlError}</p>}
        </div>
      </details>
      {error && <p className="mt-1.5 text-sm text-error">{error}</p>}
    </fieldset>
  )
}
