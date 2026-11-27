import { FileText, Download } from 'lucide-react'
import { TECHNICAL } from '../config/content'
import { LINKS } from '../config/site'
import { asset } from '../utils/assets'
import { trackEvent } from '../utils/analytics'
import { Picture } from '../components/Picture'
import { Reveal } from '../components/Reveal'
import './TechnicalInfo.css'

export function TechnicalInfo() {
  const pdf = asset(LINKS.fichaTecnica)
  return (
    <section id="ficha-tecnica" className="section techinfo" aria-labelledby="techinfo-title">
      <div className="container techinfo__card">
        <div className="techinfo__copy">
          <Reveal as="p" className="eyebrow techinfo__eyebrow">
            {TECHNICAL.eyebrow}
          </Reveal>
          <Reveal as="h2" id="techinfo-title" className="section__title display techinfo__title" delay={0.05}>
            {TECHNICAL.title}
          </Reveal>
          <Reveal as="p" className="section__intro" delay={0.1}>
            {TECHNICAL.intro}
          </Reveal>

          <Reveal as="dl" className="techinfo__specs" delay={0.15}>
            {TECHNICAL.specs.map((s) => (
              <div className="spec" key={s.label}>
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </Reveal>

          <Reveal className="techinfo__ctas" delay={0.2}>
            <a
              className="btn btn--primary"
              href={pdf}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('click_ficha_tecnica', { location: 'ficha', action: 'view' })}
            >
              <FileText size={18} aria-hidden="true" />
              {TECHNICAL.ctaView}
            </a>
            <a
              className="btn btn--outline"
              href={pdf}
              download="total-tech-ficha-tecnica.pdf"
              onClick={() => trackEvent('click_ficha_tecnica', { location: 'ficha', action: 'download' })}
            >
              <Download size={18} aria-hidden="true" />
              {TECHNICAL.ctaDownload}
            </a>
          </Reveal>
        </div>

        <Reveal className="techinfo__visual" y={30} amount={0.2}>
          <picture className="techinfo__seal">
            <source
              type="image/webp"
              srcSet={`${asset('assets/brand/garantia-15-anios-320w.webp')} 320w, ${asset('assets/brand/garantia-15-anios-640w.webp')} 640w`}
              sizes="(max-width: 1023px) 88px, 120px"
            />
            <img
              src={asset('assets/brand/garantia-15-anios-320w.png')}
              srcSet={`${asset('assets/brand/garantia-15-anios-320w.png')} 320w, ${asset('assets/brand/garantia-15-anios-640w.png')} 640w`}
              sizes="(max-width: 1023px) 88px, 120px"
              alt="Garantía de 15 años de Total Tech"
              width={320}
              height={320}
              loading="lazy"
              decoding="async"
              draggable={false}
            />
          </picture>
          <div className="techinfo__products">
            <figure className="techinfo__product techinfo__product--20">
              <Picture
                base="assets/product/total-tech-20l"
                widths={[480, 800]}
                formats={['avif', 'webp', 'png']}
                alt="Balde Total Tech de 20 litros"
                sizes="(max-width: 1023px) 46vw, 300px"
                width={800}
                height={884}
              />
              <figcaption>20 L</figcaption>
            </figure>
            <figure className="techinfo__product techinfo__product--4">
              <Picture
                base="assets/product/total-tech-4l-34"
                widths={[480, 800]}
                formats={['avif', 'webp', 'png']}
                alt="Balde Total Tech de 4 litros"
                sizes="(max-width: 1023px) 36vw, 220px"
                width={800}
                height={850}
              />
              <figcaption>4 L</figcaption>
            </figure>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
