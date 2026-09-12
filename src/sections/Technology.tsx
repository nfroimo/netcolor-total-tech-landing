import { motion, type Variants } from 'framer-motion'
import { Sun, Zap, House, Thermometer, VolumeX, CloudHail } from 'lucide-react'
import { BENEFITS, TECHNOLOGY } from '../config/content'
import { Picture } from '../components/Picture'
import { Reveal, RevealGroup } from '../components/Reveal'
import { useReducedMotion } from '../hooks/useReducedMotion'
import './Technology.css'

const ICONS = {
  'barrera-solar': Sun,
  'ahorra-energia': Zap,
  'techos-y-muros': House,
  'confort-termico': Thermometer,
  'aislante-acustico': VolumeX,
  'anti-granizo': CloudHail,
} as const

const tile: Variants = {
  hidden: { opacity: 0, y: 22, scale: 0.97 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

export function Technology() {
  const reduced = useReducedMotion()
  return (
    <section id="tecnologia" className="section section--dark tech" aria-labelledby="tech-title">
      <div className="container tech__grid">
        <div className="tech__head">
          <Reveal as="p" className="eyebrow tech__eyebrow">
            {TECHNOLOGY.eyebrow}
          </Reveal>
          <Reveal as="h2" id="tech-title" className="section__title display tech__title" delay={0.05}>
            {TECHNOLOGY.title} <span className="tech__title-accent">{TECHNOLOGY.titleAccent}</span>
          </Reveal>
          <Reveal as="p" className="section__intro tech__intro" delay={0.1}>
            {TECHNOLOGY.intro}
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
        </Reveal>

        <div id="beneficios" className="tech__benefits">
          <Reveal as="p" className="tech__benefits-label" amount={0.4}>
            {TECHNOLOGY.benefitsLabel}
          </Reveal>
          <RevealGroup className="benefits-grid" stagger={0.06} amount={0.2}>
            {BENEFITS.map((b) => {
              const Icon = ICONS[b.key as keyof typeof ICONS]
              return (
                <motion.article key={b.key} className={`benefit benefit--${b.tone}`} variants={tile}>
                  <span className="benefit__icon" aria-hidden="true">
                    <Icon size={22} strokeWidth={1.9} />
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
      </div>
    </section>
  )
}
