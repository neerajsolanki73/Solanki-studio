import { Component, lazy, Suspense, useRef, useState } from 'react'
import { useInView } from 'framer-motion'
import { Minus, Plus, RotateCcw, RotateCw, Tag, Undo2 } from 'lucide-react'
import Photo from '@/components/common/Photo'

// three.js is large, so it loads only when the preview is about to be seen.
const RoomScene = lazy(() => import('@/components/services/RoomScene'))

const FINISHES = [
  { name: 'Walnut and ivory', swatch: '#7a5538' },
  { name: 'Oak and sage', swatch: '#8d937c' },
  { name: 'Ebony and terracotta', swatch: '#a5563a' },
]

const supportsWebGL = () => {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(canvas.getContext('webgl2'))
  } catch {
    return false
  }
}

const Fallback = () => (
  <div className="absolute inset-0 overflow-hidden rounded-lg">
    <Photo name="room-render" sizes="(min-width: 64rem) 60vw, 100vw" className="size-full" />
    <p className="absolute inset-x-0 bottom-0 bg-[#171512]/80 px-4 py-2.5 text-sm text-[#f7f3ed]">Your browser cannot show the interactive model, so here is a still image.</p>
  </div>
)

class SceneBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  render() {
    return this.state.failed ? <Fallback /> : this.props.children
  }
}

/** Furnished room that can be turned and zoomed. Falls back to a still image. */
export default function RoomPreview({ className = '', full = false }) {
  const ref = useRef(null)
  const controls = useRef(null)
  const near = useInView(ref, { once: true, amount: 0.15 })
  const [webgl] = useState(supportsWebGL)
  const [labels, setLabels] = useState(full)
  const [finish, setFinish] = useState(0)

  const button = 'grid size-11 place-items-center rounded-full border border-charcoal/20 bg-surface transition-colors duration-300 hover:border-bronze hover:bg-sand'
  const icon = { className: 'size-4.5', strokeWidth: 1.6 }
  const act = (name) => () => controls.current?.[name]()

  return (
    <div className={`relative flex flex-col ${className}`}>
      {webgl && (
        <div role="group" aria-label="Finish" className={`flex ${full ? 'mb-3' : 'absolute -top-14 right-0 z-10'}`}>
          {FINISHES.map((f, i) => (
            <button key={f.name} type="button" aria-label={f.name} title={f.name} aria-pressed={i === finish} onClick={() => setFinish(i)} className="grid size-9 place-items-center rounded-full">
              <span className={`size-5 rounded-full ring-offset-2 ring-offset-ivory ${i === finish ? 'ring-2 ring-bronze' : ''}`} style={{ background: f.swatch }} />
            </button>
          ))}
        </div>
      )}
      <div ref={ref} role="group" aria-label="3D model of a furnished living room. Drag to turn it, or use the buttons below." className="relative min-h-0 flex-1">
        {!webgl ? <Fallback /> : near && (
          <SceneBoundary>
            <Suspense fallback={<div role="status" className="absolute inset-0 grid place-items-center text-ash"><span className="animate-pulse">Building the room</span></div>}>
              <RoomScene controls={controls} labels={labels} finish={finish} />
            </Suspense>
          </SceneBoundary>
        )}
      </div>
      {webgl && (
        <div className="mt-2 flex items-center justify-between gap-2">
          <div role="group" aria-label="View" className="flex gap-1 sm:gap-1.5">
            <button type="button" aria-label="Turn left" onClick={act('left')} className={button}><RotateCcw {...icon} /></button>
            <button type="button" aria-label="Turn right" onClick={act('right')} className={button}><RotateCw {...icon} /></button>
            <button type="button" aria-label="Zoom in" onClick={act('zoomIn')} className={button}><Plus {...icon} /></button>
            <button type="button" aria-label="Zoom out" onClick={act('zoomOut')} className={button}><Minus {...icon} /></button>
            <button type="button" aria-label="Reset view" onClick={act('reset')} className={button}><Undo2 {...icon} /></button>
          </div>
          <div>
            <button type="button" aria-pressed={labels} aria-label="Show design elements" title="Show design elements" onClick={() => setLabels((v) => !v)} className={`${button} ${labels ? '!bg-gold !text-ink' : ''}`}><Tag {...icon} /></button>
          </div>
        </div>
      )}
    </div>
  )
}
