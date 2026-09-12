/**
 * Resuelve rutas de public/assets respetando el `base` de Vite (/totaltech/).
 * Uso: asset('assets/product/total-tech-4l-800w.webp')
 */
export function asset(path: string): string {
  const base = import.meta.env.BASE_URL.endsWith('/') ? import.meta.env.BASE_URL : `${import.meta.env.BASE_URL}/`
  return `${base}${path.replace(/^\/+/, '')}`
}

/** Construye un srcset a partir de un nombre base y una lista de anchos. */
export function srcSet(base: string, widths: readonly number[], ext: string): string {
  return widths.map((w) => `${asset(`${base}-${w}w.${ext}`)} ${w}w`).join(', ')
}
