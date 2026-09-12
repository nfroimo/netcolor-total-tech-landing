import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Play } from 'lucide-react'
import { APPLICATION } from '../config/content'
import { asset } from '../utils/assets'
import { trackEvent } from '../utils/analytics'
import { Picture } from '../components/Picture'
import { Reveal, RevealGroup, revealItem } from '../components/Reveal'
import './Application.css'

export function Application() {
  const [playing, setPlaying] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  const play = () => {
    setPlaying(true)
    trackEvent('play_video_aplicacion', { location: 'aplicacion' })
    // El <video> ya está montado (preload="none"); al pedir play carga y reproduce con audio.
    requestAnimationFrame(() => {
      const v = videoRef.current
      if (!v) return
      v.muted = false
      void v.play().catch(() => setPlaying(false))
    })
  }

  return (
    <section id="aplicacion" className="section app" aria-labelledby="app-title">
      <div className="container app__grid">
        <div className="section__head app__head">
          <Reveal as="p" className="eyebrow app__eyebrow">
            {APPLICATION.eyebrow}
          </Reveal>
          <Reveal as="h2" id="app-title" className="section__title display" delay={0.05}>
            {APPLICATION.title}
          </Reveal>
          <Reveal as="p" className="section__intro" delay={0.1}>
            {APPLICATION.intro}
          </Reveal>
        </div>

        <Reveal className="app__player" y={30} amount={0.2}>
          <div className={`app__frame${playing ? ' is-playing' : ''}`}>
            <video
              ref={videoRef}
              className="app__video"
              src={asset('assets/video/aplicacion.mp4')}
              poster={asset('assets/video/aplicacion-poster-576w.jpg')}
              preload="none"
              playsInline
              controls={playing}
              width={576}
              height={1024}
              aria-label={APPLICATION.videoTitle}
              onEnded={() => setPlaying(false)}
            />
            {!playing && (
              <button type="button" className="app__play" onClick={play} aria-label={`Reproducir: ${APPLICATION.videoTitle}`}>
                <span className="app__play-btn" aria-hidden="true">
                  <Play size={26} fill="currentColor" />
                </span>
                <span className="app__play-label">Ver video de aplicación</span>
              </button>
            )}
          </div>
        </Reveal>

        <div className="app__body">
          <RevealGroup className="app__methods" stagger={0.1}>
            {APPLICATION.methods.map((m) => (
              <motion.article key={m.key} className="method" variants={revealItem}>
                <div className="method__media">
                  <Picture
                    base={`assets/application/${m.photo}`}
                    widths={[360, 480, 720]}
                    alt={m.title}
                    sizes="(max-width: 767px) 70vw, (max-width: 1279px) 30vw, 220px"
                    width={720}
                    height={1280}
                  />
                  <img
                    className="method__icon"
                    src={asset(`assets/application/${m.icon}-white-256w.png`)}
                    alt=""
                    width={256}
                    height={220}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <h3 className="method__title">{m.title}</h3>
              </motion.article>
            ))}
          </RevealGroup>

          <RevealGroup className="app__facts" stagger={0.06} amount={0.4}>
            {APPLICATION.quickFacts.map((f) => (
              <motion.div key={f.label} className="fact" variants={revealItem}>
                <span className="fact__value">{f.value}</span>
                <span className="fact__label">{f.label}</span>
              </motion.div>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  )
}
