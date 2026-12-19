import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { X } from 'lucide-react'
import Button from '@/components/common/Button'
import { useScrollLock } from '@/hooks/useScrollLock'

/** Native dialog: focus trap, Escape and backdrop come from the browser. */
export default function Modal({ title, onClose, children, width = 'max-w-2xl' }) {
  const ref = useRef(null)
  useScrollLock(true)

  useEffect(() => {
    const dialog = ref.current
    const opener = document.activeElement
    dialog.showModal()
    return () => {
      dialog.close()
      opener?.focus?.({ preventScroll: true })
    }
  }, [])

  return (
    <dialog
      ref={ref}
      aria-label={title}
      onCancel={(e) => {
        // File and select pickers inside the dialog also fire cancel.
        if (e.target !== ref.current) return
        e.preventDefault()
        onClose()
      }}
      onMouseDown={(e) => e.target === ref.current && onClose()}
      className="m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto bg-transparent p-3 text-text backdrop:bg-[#171512]/70 open:grid sm:p-6"
      data-modal
    >
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className={`m-auto w-full ${width} rounded-lg bg-surface p-5 shadow-[0_30px_80px_rgb(23_21_18/0.35)] sm:p-8`}
      >
        <div className="mb-6 flex items-start justify-between gap-4">
          <h2 className="display-md">{title}</h2>
          <button type="button" onClick={onClose} aria-label="Close" className="-mt-1 -mr-2 grid size-11 shrink-0 place-items-center rounded-full transition-colors hover:bg-sand"><X className="size-5" strokeWidth={1.5} /></button>
        </div>
        {children}
      </motion.div>
    </dialog>
  )
}

export function ConfirmDialog({ title, text, action, onConfirm, onClose }) {
  return (
    <Modal title={title} onClose={onClose} width="max-w-md">
      <p className="text-ash">{text}</p>
      <div className="mt-7 flex flex-wrap justify-end gap-3">
        <Button variant="outline" size="sm" onClick={onClose}>Cancel</Button>
        <Button variant="danger" size="sm" onClick={onConfirm}>{action}</Button>
      </div>
    </Modal>
  )
}
