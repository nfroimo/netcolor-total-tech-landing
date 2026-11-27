import { useCallback, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { motion } from 'framer-motion'
import { Play } from 'lucide-react'
import { asset } from '../utils/assets'
import { Reveal, RevealGroup, revealItem } from '../components/Reveal'
import { VideoModal } from '../components/VideoModal'
import './Demos.css'

const DEMOS_COPY = {
  eyebrow: 'Total Tech en acción',
  title: '¿Qué tienen en común el agua, el hielo y un huevo?',
  intro: 'Descubrí qué pasa cuando ponemos Total Tech a prueba. Mirá las tres demostraciones.',
  cta: 'Ver demostración',
} as const

// Videos 9:16 exactos (el hielo lleva bandas mínimas) para que el modal no recorte nada.
const DEMOS = [
  {
    key: 'agua',
    title: 'La prueba del agua',
    text: '¿Cómo se comporta el agua sobre la superficie?',
    width: 720,
    height: 1280,
  },
  {
    key: 'hielo',
    title: 'La prueba del hielo',
    text: '¿Dónde tarda más en derretirse?',
    width: 486,
    height: 864,
  },
  {
    key: 'huevo',
    title: 'La prueba del huevo',
    text: '¿Qué pasa con un huevo sobre una superficie caliente?',
    width: 720,
    height: 1280,
  },
] as const

const videoSrc = (key: string) => asset(`assets/video/demo-${key}.mp4`)
const posterSrc = (key: string, ext: 'jpg' | 'webp') => asset(`assets/video/demo-${key}-poster.${ext}`)

export function Demos() {
  const [isOpen, setIsOpen] = useState(false)
  // Se conserva el último video elegido para que no cambie durante la animación de salida.
  const [current, setCurrent] = useState(0)
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const demo = DEMOS[current]

  const open = (i: number, trigger: HTMLButtonElement) => {
    // Safari no enfoca los botones al hacer clic: así el modal sabe a dónde devolver el foco.
    trigger.focus()
    // Monta el modal de forma síncrona para iniciar la reproducción dentro del mismo gesto
    // del usuario (con audio). Si el navegador la bloquea, quedan el poster y los controles.
    flushSync(() => {
      setCurrent(i)
      setIsOpen(true)
    })
    const matches = document.querySelectorAll<HTMLVideoElement>(`.vmodal video[src="${videoSrc(DEMOS[i].key)}"]`)
    const video = matches[matches.length - 1] ?? null
    videoRef.current = video
    if (video) void video.play().catch(() => {})
  }

  const close = useCallback(() => {
    // Se pausa antes de la animación de salida: AnimatePresence mantiene el video montado.
    videoRef.current?.pause()
    videoRef.current = null
    setIsOpen(false)
  }, [])

  return (
    <section id="demostraciones" className="section demos" aria-labelledby="demos-title">
      <div className="container">
        <div className="section__head demos__head">
          <Reveal as="p" className="eyebrow demos__eyebrow">
            {DEMOS_COPY.eyebrow}
          </Reveal>
          <Reveal as="h2" id="demos-title" className="section__title display" delay={0.05}>
            {DEMOS_COPY.title}
          </Reveal>
          <Reveal as="p" className="section__intro" delay={0.1}>
            {DEMOS_COPY.intro}
          </Reveal>
        </div>

        <RevealGroup className="demos__grid" stagger={0.1}>
          {DEMOS.map((d, i) => (
            <motion.article key={d.key} className="demos__card" variants={revealItem}>
              <div className="demos__frame">
                <picture>
                  <source type="image/webp" srcSet={posterSrc(d.key, 'webp')} />
                  <img
                    src={posterSrc(d.key, 'jpg')}
                    alt=""
                    width={d.width}
                    height={d.height}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                  />
                </picture>
                <span className="demos__play" aria-hidden="true">
                  <Play size={24} fill="currentColor" />
                </span>
              </div>
              <div className="demos__body">
                <h3 className="demos__title">{d.title}</h3>
                <p className="demos__text">{d.text}</p>
                <button
                  type="button"
                  className="btn btn--outline btn--sm demos__cta"
                  aria-label={`${DEMOS_COPY.cta}: ${d.title}`}
                  onClick={(e) => open(i, e.currentTarget)}
                >
                  {DEMOS_COPY.cta}
                </button>
              </div>
            </motion.article>
          ))}
        </RevealGroup>
      </div>

      <VideoModal
        open={isOpen}
        onClose={close}
        src={videoSrc(demo.key)}
        poster={posterSrc(demo.key, 'jpg')}
        title={`Demostración Total Tech: ${demo.title}`}
      />
    </section>
  )
}
