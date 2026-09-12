import { motion, type Variants } from 'framer-motion'
import { Sun, Zap, House, Thermometer, VolumeX, CloudHail } from 'lucide-react'
import { BENEFITS } from '../config/content'
import { Reveal, RevealGroup } from '../components/Reveal'
import './Benefits.css'

const ICONS = {
  'barrera-solar': Sun,
  'ahorra-energia': Zap,
  'techos-y-muros': House,
  'confort-termico': Thermometer,
  'aislante-acustico': VolumeX,
  'anti-granizo': CloudHail,
} as const

const tile: Variants = {
  hidden: { opacity: 0, y: 28, scale: 0.97 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
}

export function Benefits() {
  return (
    <section id="beneficios" className="section section--dark benefits" aria-labelledby="benefits-title">
      <div className="container">
        <div className="benefits__head">
          <Reveal as="p" className="eyebrow benefits__eyebrow">
            Beneficios
          </Reveal>
          <Reveal as="h2" id="benefits-title" className="section__title display" delay={0.05}>
            Seis razones, un solo escudo.
          </Reveal>
          <Reveal as="p" className="section__intro" delay={0.1}>
            Protegé tu casa del calor, el frío y la humedad todo el año.
          </Reveal>
        </div>

        <RevealGroup className="benefits__grid" stagger={0.07} amount={0.15}>
          {BENEFITS.map((b) => {
            const Icon = ICONS[b.key as keyof typeof ICONS]
            return (
              <motion.article key={b.key} className={`benefit benefit--${b.tone}`} variants={tile} whileHover="hover">
                <span className="benefit__icon" aria-hidden="true">
                  <Icon size={30} strokeWidth={1.75} />
                </span>
                <h3 className="benefit__title">
                  <span>{b.line1}</span>
                  <span>{b.line2}</span>
                </h3>
                <span className="benefit__shine" aria-hidden="true" />
              </motion.article>
            )
          })}
        </RevealGroup>
      </div>
    </section>
  )
}
