import { asset, srcSet } from '../utils/assets'

type Props = {
  /** Ruta base sin sufijo de ancho ni extensión, p. ej. 'assets/surfaces/concreto' */
  base: string
  widths: readonly number[]
  /** Formatos disponibles en orden de preferencia (el último es el fallback en <img>). */
  formats?: readonly ('avif' | 'webp' | 'jpg' | 'png')[]
  alt: string
  sizes: string
  width: number
  height: number
  className?: string
  loading?: 'lazy' | 'eager'
  fetchPriority?: 'high' | 'low' | 'auto'
  decoding?: 'async' | 'sync' | 'auto'
  draggable?: boolean
}

/** <picture> con AVIF/WebP + fallback, srcset/sizes y dimensiones fijas (sin CLS). */
export function Picture({
  base,
  widths,
  formats = ['avif', 'webp', 'jpg'],
  alt,
  sizes,
  width,
  height,
  className,
  loading = 'lazy',
  fetchPriority = 'auto',
  decoding = 'async',
  draggable = false,
}: Props) {
  const fallback = formats[formats.length - 1]
  const largest = Math.max(...widths)
  const mime: Record<string, string> = { avif: 'image/avif', webp: 'image/webp', jpg: 'image/jpeg', png: 'image/png' }
  return (
    <picture className={className}>
      {formats.slice(0, -1).map((f) => (
        <source key={f} type={mime[f]} srcSet={srcSet(base, widths, f)} sizes={sizes} />
      ))}
      <img
        src={asset(`${base}-${largest}w.${fallback}`)}
        srcSet={widths.length > 1 ? srcSet(base, widths, fallback) : undefined}
        sizes={widths.length > 1 ? sizes : undefined}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        decoding={decoding}
        fetchPriority={fetchPriority}
        draggable={draggable}
      />
    </picture>
  )
}
