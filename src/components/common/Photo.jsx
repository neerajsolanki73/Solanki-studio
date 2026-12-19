import { useState } from 'react'
import { ImageOff } from 'lucide-react'
import { altText } from '@/data/alt'
import dimensions from '@/data/images.json'

const WIDTHS = [640, 1280, 2000]
const isUrl = (name) => /^https?:\/\//.test(name ?? '')

// `sizes` for full-screen covers: on a tall phone, a wide photo is drawn far wider than the screen.
export const COVER_SIZES = '(max-aspect-ratio: 1/1) 240vw, 100vw'
export const photoSrc = (name, width = 1280) => (isUrl(name) ? name : `/images/${name}-${width}.webp`)
const srcSet = (name) => WIDTHS.map((width) => `${photoSrc(name, width)} ${width}w`).join(', ')
/** Starts downloading a photo before the page that shows it is on screen. */
export const preloadPhoto = (name, sizes) => Object.assign(new Image(), { fetchPriority: 'high', sizes, srcset: srcSet(name) })
export const photoRatio = (name) => (dimensions[name] ? dimensions[name].w / dimensions[name].h : 1.5)
export const photoAlt = (name) => altText[name] ?? 'Project photo'
/** Photos an editor can pick from. Portraits are kept out. */
export const photoLibrary = Object.keys(dimensions).filter((n) => !n.startsWith('team-') && !n.startsWith('client-'))

/**
 * Responsive photo that fills its wrapper. `name` is a photo from public/images or a web
 * address. Size the wrapper through `className`, the crop through `imgClassName`.
 * `dark` is for photos behind light text: the space stays dark until the photo is there.
 */
export default function Photo({ name, alt = photoAlt(name), sizes = '100vw', priority = false, dark = false, className = '', imgClassName = '' }) {
  const [state, setState] = useState('loading')
  const size = dimensions[name]
  const available = size || isUrl(name)

  return (
    <div className={`relative overflow-hidden ${dark ? 'bg-charcoal' : 'bg-beige'} ${className}`}>
      {available && !dark && state === 'loading' && <div aria-hidden="true" className="absolute inset-0 animate-pulse bg-sand" />}
      {(!available || state === 'error') && (
        <div role="img" aria-label="Photo not available" className="absolute inset-0 grid place-items-center text-bronze-deep"><ImageOff className="size-6" strokeWidth={1.4} /></div>
      )}
      {available && state !== 'error' && (
        <img
          key={name}
          src={photoSrc(name)}
          srcSet={size && srcSet(name)}
          sizes={size && sizes}
          width={size?.w}
          height={size?.h}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding="async"
          ref={(img) => {
            if (img?.complete && img.naturalWidth) setState('loaded')
          }}
          onLoad={() => setState('loaded')}
          onError={() => setState('error')}
          className={`absolute inset-0 size-full object-cover transition-[opacity,scale] duration-[1200ms] ease-studio ${state === 'loaded' ? 'opacity-100' : 'opacity-0'} ${imgClassName}`}
        />
      )}
    </div>
  )
}
