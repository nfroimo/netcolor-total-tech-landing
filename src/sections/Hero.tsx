import { useCallback, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { MapPin, ArrowDown, Volume2, Play } from 'lucide-react'
import { HERO } from '../config/content'
import { LINKS, SITE } from '../config/site'
import { asset, srcSet } from '../utils/assets'
import { trackEvent } from '../utils/analytics'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { useScrollTo } from '../hooks/useScrollTo'
import { VideoModal } from '../components/VideoModal'
import './Hero.css'

// Desktop/tablet apaisado: versión panorámica (la foto original con los laterales extendidos).
// La imagen se ajusta por ALTURA (object-fit: cover, 2.25:1 sobre viewports ~16:10), por eso
// `sizes` se declara mayor que el viewport: así el navegador elige una fuente con densidad real.
const WIDE = 'assets/campaign/casa-verano-invierno-wide'
const WIDE_W = [1024, 1440, 1920, 2560] as const
const WIDE_SIZES = '150vw'
// Mobile / tablet vertical: recorte 4:5 de la pieza original.
const PORT = 'assets/campaign/casa-verano-invierno-portrait'
const PORT_W = [560, 800, 1080] as const
// Cualquier viewport vertical (teléfonos y tablets en portrait) usa la pieza vertical.
const PORT_MEDIA = '(max-width: 767px), (orientation: portrait)'

const ease = [0.22, 1, 0.36, 1] as const
const item = {
  hidden: { opacity: 0, y: 26 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.8, ease, delay: 0.15 + i * 0.09 } }),
}

export function Hero() {
  const reduced = useReducedMotion()
  const scrollTo = useScrollTo()
  const [modal, setModal] = useState(false)
  // En pantallas chicas se sirve el loop liviano (432x768, ~1 MB) en vez del de 576x1024.
  const [loopSrc] = useState(() =>
    window.matchMedia('(max-width: 767px)').matches
      ? 'assets/video/lanzamiento-loop-mobile.mp4'
      : 'assets/video/lanzamiento-loop.mp4',
  )
  const frameRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: frameRef, offset: ['start start', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', reduced ? '0%' : '12%'])

  // React no escribe el atributo `muted` en el DOM (bug conocido): sin él, iOS/Safari bloquean el
  // autoplay. Se fuerza por ref y se intenta reproducir explícitamente.
  const loopRef = useCallback((el: HTMLVideoElement | null) => {
    if (!el) return
    el.muted = true
    el.defaultMuted = true
    el.setAttribute('muted', '')
    const tryPlay = () => el.play().catch(() => {})
    if (el.readyState >= 2) tryPlay()
    else el.addEventListener('loadeddata', tryPlay, { once: true })
  }, [])

  const openModal = () => {
    trackEvent('play_video_lanzamiento', { location: 'hero' })
    setModal(true)
  }

  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="hero__frame" ref={frameRef}>
        <motion.div
          className="hero__bg"
          style={{ y: bgY }}
          initial={reduced ? false : { scale: 1.06 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.6, ease }}
        >
          <picture>
            <source media={PORT_MEDIA} type="image/avif" srcSet={srcSet(PORT, PORT_W, 'avif')} sizes="100vw" />
            <source media={PORT_MEDIA} type="image/webp" srcSet={srcSet(PORT, PORT_W, 'webp')} sizes="100vw" />
            <source media={PORT_MEDIA} srcSet={srcSet(PORT, PORT_W, 'jpg')} sizes="100vw" />
            <source type="image/avif" srcSet={srcSet(WIDE, WIDE_W, 'avif')} sizes={WIDE_SIZES} />
            <source type="image/webp" srcSet={srcSet(WIDE, WIDE_W, 'webp')} sizes={WIDE_SIZES} />
            <img
              src={asset(`${WIDE}-1920w.jpg`)}
              srcSet={srcSet(WIDE, WIDE_W, 'jpg')}
              sizes={WIDE_SIZES}
              alt="Casa dividida en dos estaciones: verano soleado a la izquierda e invierno nevado a la derecha, con interiores confortables gracias a Total Tech"
              width={1920}
              height={853}
              fetchPriority="high"
              decoding="async"
              draggable={false}
            />
          </picture>
        </motion.div>
        <div className="hero__overlay" aria-hidden="true" />

        <div className="hero__content">
          <div className="hero__copy">
            <motion.p className="eyebrow hero__eyebrow" variants={item} custom={0} initial="hidden" animate="show">
              {HERO.eyebrow}
            </motion.p>

            <motion.h1 id="hero-title" className="hero__title" variants={item} custom={1} initial="hidden" animate="show">
              <picture>
                <source
                  type="image/webp"
                  srcSet={srcSet('assets/brand/totaltech-logotipo', [480, 720, 1200], 'webp')}
                  sizes="(max-width: 767px) 78vw, 380px"
                />
                <img
                  src={asset('assets/brand/totaltech-logotipo-720w.png')}
                  srcSet={srcSet('assets/brand/totaltech-logotipo', [480, 720, 1200], 'png')}
                  sizes="(max-width: 767px) 78vw, 380px"
                  alt=""
                  width={720}
                  height={197}
                  fetchPriority="high"
                  decoding="async"
                  draggable={false}
                />
              </picture>
              <span className="sr-only">
                {SITE.productName} — {SITE.productSubtitle}
              </span>
            </motion.h1>

            <motion.p className="hero__claim display" variants={item} custom={2} initial="hidden" animate="show">
              <span className="hero__claim-1">{HERO.claimLine1}</span>
              <span className="hero__claim-2">{HERO.claimLine2}</span>
            </motion.p>

            <motion.p className="hero__tag" variants={item} custom={3} initial="hidden" animate="show">
              {HERO.tagline}
            </motion.p>

            <motion.div className="hero__ctas" variants={item} custom={4} initial="hidden" animate="show">
              <a
                className="btn btn--primary"
                href={LINKS.dondeComprar}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('click_donde_comprar', { location: 'hero' })}
              >
                <MapPin size={18} aria-hidden="true" />
                {HERO.ctaPrimary}
              </a>
              <a
                className="btn btn--ghost"
                href="#aplicacion"
                onClick={(e) => {
                  e.preventDefault()
                  scrollTo('aplicacion')
                }}
              >
                {HERO.ctaSecondary}
                <ArrowDown size={18} aria-hidden="true" />
              </a>
            </motion.div>
          </div>

          <motion.div className="hero__lead" variants={item} custom={5} initial="hidden" animate="show">
            <img
              className="hero__badge"
              src={asset('assets/brand/escudo-termico-total-320w.png')}
              srcSet={`${asset('assets/brand/escudo-termico-total-320w.png')} 1x, ${asset('assets/brand/escudo-termico-total-640w.png')} 2x`}
              alt="Escudo Térmico Total"
              width={320}
              height={382}
              decoding="async"
              draggable={false}
            />
            <p>{HERO.lead}</p>
          </motion.div>

          <motion.div
            className="hero__card"
            initial={reduced ? false : { opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, ease, delay: 0.5 }}
          >
            <button type="button" className="hero__video-btn" onClick={openModal} aria-label="Ver el video de lanzamiento con sonido">
              {reduced ? (
                <img
                  className="hero__video"
                  src={asset('assets/video/lanzamiento-poster-576w.jpg')}
                  srcSet={`${asset('assets/video/lanzamiento-poster-576w.webp')}`}
                  alt=""
                  width={576}
                  height={1024}
                />
              ) : (
                <video
                  ref={loopRef}
                  className="hero__video"
                  src={asset(loopSrc)}
                  poster={asset('assets/video/lanzamiento-poster-576w.jpg')}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  width={576}
                  height={1024}
                  aria-hidden="true"
                  tabIndex={-1}
                />
              )}
              <span className="hero__video-play" aria-hidden="true">
                {reduced ? <Play size={22} /> : <Volume2 size={20} />}
              </span>
            </button>
            <div className="hero__card-meta">
              <span className="hero__card-title">{HERO.videoTitle}</span>
              <span className="hero__card-hint">{HERO.videoHint}</span>
            </div>
          </motion.div>
        </div>
      </div>

      <VideoModal
        open={modal}
        onClose={() => setModal(false)}
        src={asset('assets/video/lanzamiento.mp4')}
        poster={asset('assets/video/lanzamiento-poster-576w.jpg')}
        title="Video de lanzamiento Total Tech"
      />
    </section>
  )
}
