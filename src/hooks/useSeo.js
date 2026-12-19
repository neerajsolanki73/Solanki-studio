import { useEffect } from 'react'
import { site } from '@/data/site'

function upsert(selector, tag, attrs) {
  let el = document.head.querySelector(selector)
  if (!el) {
    el = document.createElement(tag)
    document.head.appendChild(el)
  }
  Object.entries(attrs).forEach(([key, value]) => el.setAttribute(key, value))
}

/** Sets the title, description, canonical URL and social tags for the current page. */
export function useSeo({ title, description = site.description, image = 'mumbai-living', noindex = false }) {
  useEffect(() => {
    const fullTitle = title ? `${title} | ${site.name}` : `${site.name} | Luxury Interior Design & Architecture`
    const url = window.location.origin + window.location.pathname
    const imageUrl = /^https?:/.test(image) ? image : `${window.location.origin}/images/${image}-1280.webp`

    document.title = fullTitle
    upsert('meta[name="description"]', 'meta', { name: 'description', content: description })
    upsert('meta[name="robots"]', 'meta', { name: 'robots', content: noindex ? 'noindex' : 'index, follow' })
    upsert('link[rel="canonical"]', 'link', { rel: 'canonical', href: url })
    upsert('meta[property="og:title"]', 'meta', { property: 'og:title', content: fullTitle })
    upsert('meta[property="og:description"]', 'meta', { property: 'og:description', content: description })
    upsert('meta[property="og:url"]', 'meta', { property: 'og:url', content: url })
    upsert('meta[property="og:image"]', 'meta', { property: 'og:image', content: imageUrl })
  }, [title, description, image, noindex])
}
