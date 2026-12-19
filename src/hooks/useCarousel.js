import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * Arrow buttons for a native horizontal scroller, so touch and trackpads keep working.
 * Put `ref` on the scrolling list. `index` is the first visible item.
 */
export function useCarousel(count) {
  const ref = useRef(null)
  const [state, setState] = useState({ index: 0, atStart: true, atEnd: false, pages: 1 })

  const measure = useCallback(() => {
    const el = ref.current
    const item = el?.firstElementChild
    if (!item) return
    const second = el.children[1]
    const step = second ? second.offsetLeft - item.offsetLeft : el.clientWidth
    const max = el.scrollWidth - el.clientWidth
    const next = {
      index: Math.round(el.scrollLeft / step),
      atStart: el.scrollLeft < 4,
      atEnd: el.scrollLeft > max - 4,
      pages: Math.round(max / step) + 1,
    }
    setState((old) => (Object.keys(next).every((k) => old[k] === next[k]) ? old : next))
  }, [])

  useEffect(() => {
    const el = ref.current
    if (!el) return
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    el.addEventListener('scroll', measure, { passive: true })
    return () => {
      observer.disconnect()
      el.removeEventListener('scroll', measure)
    }
  }, [measure, count])

  const goTo = useCallback((index) => {
    const el = ref.current
    const item = el?.children[index]
    if (item) el.scrollTo({ left: item.offsetLeft - el.firstElementChild.offsetLeft, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }, [])

  return { ref, ...state, goTo, next: () => goTo(Math.min(state.index + 1, count - 1)), previous: () => goTo(Math.max(state.index - 1, 0)) }
}
