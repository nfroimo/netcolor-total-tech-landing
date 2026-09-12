import { motion } from 'framer-motion'
import { SURFACES } from '../config/content'
import { Picture } from '../components/Picture'
import { Reveal, RevealGroup, revealItem } from '../components/Reveal'
import './Surfaces.css'

const TILE_W: Record<string, number> = {
  'chapa-galvanizada-cincalum': 413,
  fibrocemento: 418,
  concreto: 413,
  mamposteria: 413,
  baldosas: 418,
  'superficies-con-asfalto': 413,
}
const TILE_H: Record<string, number> = {
  'chapa-galvanizada-cincalum': 332,
  fibrocemento: 332,
  concreto: 332,
  mamposteria: 322,
  baldosas: 322,
  'superficies-con-asfalto': 322,
}

export function Surfaces() {
  return (
    <section id="superficies" className="section surfaces" aria-labelledby="surfaces-title">
      <div className="container">
        <div className="section__head">
          <Reveal as="p" className="eyebrow surfaces__eyebrow">
            {SURFACES.eyebrow}
          </Reveal>
          <Reveal as="h2" id="surfaces-title" className="section__title display" delay={0.05}>
            {SURFACES.title}
          </Reveal>
          <Reveal as="p" className="section__intro" delay={0.1}>
            {SURFACES.intro}
          </Reveal>
        </div>

        <RevealGroup className="surfaces__grid" stagger={0.06} amount={0.15}>
          <motion.figure className="surface surface--wide" variants={revealItem}>
            <Picture
              base={`assets/surfaces/${SURFACES.wide.key}`}
              widths={[640, 900, 1254]}
              alt={SURFACES.wide.label}
              sizes="(max-width: 767px) 86vw, 1320px"
              width={1254}
              height={336}
            />
            <figcaption>{SURFACES.wide.label}</figcaption>
          </motion.figure>
          {SURFACES.items.map((s) => (
            <motion.figure className="surface" key={s.key} variants={revealItem}>
              <Picture
                base={`assets/surfaces/${s.key}`}
                widths={[320, TILE_W[s.key]]}
                alt={s.label}
                sizes="(max-width: 767px) 72vw, 33vw"
                width={TILE_W[s.key]}
                height={TILE_H[s.key]}
              />
              <figcaption>{s.label}</figcaption>
            </motion.figure>
          ))}
        </RevealGroup>
      </div>
    </section>
  )
}
