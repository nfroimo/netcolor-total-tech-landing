import { motion } from 'framer-motion'
import { SunMedium, Droplets, ThermometerSnowflake, CircleCheck } from 'lucide-react'
import { TECHNOLOGY } from '../config/content'
import { Picture } from '../components/Picture'
import { Reveal, RevealGroup, revealItem } from '../components/Reveal'
import { useReducedMotion } from '../hooks/useReducedMotion'
import './Technology.css'

const ICONS = {
  reflexion: SunMedium,
  impermeabilidad: Droplets,
  aislacion: ThermometerSnowflake,
} as const

export function Technology() {
  const reduced = useReducedMotion()
  return (
    <section id="tecnologia" className="section section--dark tech" aria-labelledby="tech-title">
      <div className="container tech__grid">
        <div className="tech__copy">
          <Reveal as="p" className="eyebrow tech__eyebrow">
            {TECHNOLOGY.eyebrow}
          </Reveal>
          <Reveal as="h2" id="tech-title" className="section__title display tech__title" delay={0.05}>
            {TECHNOLOGY.title} <span className="tech__title-accent">{TECHNOLOGY.titleAccent}</span>
          </Reveal>
          <Reveal as="p" className="section__intro" delay={0.1}>
            {TECHNOLOGY.intro}
          </Reveal>

          <RevealGroup className="tech__pillars" stagger={0.1}>
            {TECHNOLOGY.pillars.map((p, i) => {
              const Icon = ICONS[p.key as keyof typeof ICONS]
              return (
                <motion.div className="tech__pillar" key={p.key} variants={revealItem}>
                  <span className="tech__pillar-icon" aria-hidden="true">
                    <Icon size={22} strokeWidth={1.8} />
                  </span>
                  <div>
                    <h3 className="tech__pillar-title">
                      <span className="tech__pillar-n">0{i + 1}</span> {p.title}
                    </h3>
                    <p className="tech__pillar-text">{p.text}</p>
                  </div>
                </motion.div>
              )
            })}
          </RevealGroup>

          <Reveal className="tech__note" delay={0.1}>
            <p className="tech__note-text">{TECHNOLOGY.note}</p>
            <ul className="tech__extras" aria-label="Otras propiedades documentadas">
              {TECHNOLOGY.extras.map((e) => (
                <li key={e}>
                  <CircleCheck size={15} aria-hidden="true" />
                  {e}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal className="tech__visual" y={30} amount={0.2}>
          <div className="tech__glow" aria-hidden="true" />
          <motion.div
            className="tech__product"
            animate={reduced ? undefined : { y: [0, -10, 0] }}
            transition={{ duration: 7, ease: 'easeInOut', repeat: Infinity }}
          >
            <Picture
              base="assets/product/total-tech-4l"
              widths={[480, 800, 1200]}
              formats={['avif', 'webp', 'png']}
              alt="Balde Total Tech Membrana Impermeable Atérmica de 4 litros"
              sizes="(max-width: 1023px) 70vw, 34vw"
              width={800}
              height={850}
            />
          </motion.div>
          <div className="tech__formula" aria-hidden="true">
            <span>Reflexión</span>
            <b>+</b>
            <span>Impermeabilidad</span>
            <b>+</b>
            <span>Aislación</span>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
