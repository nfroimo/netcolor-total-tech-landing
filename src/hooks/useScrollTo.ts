import { useCallback } from 'react'
import { useReducedMotion } from './useReducedMotion'

/** Scroll suave a una sección por id (respeta prefers-reduced-motion). */
export function useScrollTo() {
  const reduced = useReducedMotion()
  return useCallback(
    (id: string) => {
      const el = document.getElementById(id)
      if (!el) return
      el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
      // Actualiza el hash sin salto adicional.
      if (history.replaceState) history.replaceState(null, '', `#${id}`)
    },
    [reduced],
  )
}
