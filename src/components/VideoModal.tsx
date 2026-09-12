import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { useLockBody } from '../hooks/useLockBody'
import './VideoModal.css'

type Props = {
  open: boolean
  onClose: () => void
  src: string
  poster: string
  title: string
}

/** Modal accesible para reproducir un video vertical con controles y audio. */
export function VideoModal({ open, onClose, src, poster, title }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  useLockBody(open)

  useEffect(() => {
    if (!open) return
    const prevFocus = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab') {
        // Focus trap mínimo: sólo hay dos elementos focusables (cerrar + video).
        const focusables = [closeRef.current, videoRef.current].filter(Boolean) as HTMLElement[]
        const idx = focusables.indexOf(document.activeElement as HTMLElement)
        const next = e.shiftKey ? (idx <= 0 ? focusables.length - 1 : idx - 1) : (idx + 1) % focusables.length
        focusables[next]?.focus()
        e.preventDefault()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      prevFocus?.focus()
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="vmodal"
          role="dialog"
          aria-modal="true"
          aria-label={title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
        >
          <motion.div
            className="vmodal__panel"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: 8 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <button ref={closeRef} type="button" className="vmodal__close" onClick={onClose} aria-label="Cerrar video">
              <X size={22} aria-hidden="true" />
            </button>
            <video
              ref={videoRef}
              className="vmodal__video"
              src={src}
              poster={poster}
              controls
              autoPlay
              playsInline
              preload="metadata"
              width={576}
              height={1024}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
