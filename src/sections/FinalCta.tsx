import { MapPin, FileText, Mail, Phone, Instagram, Facebook, Youtube } from 'lucide-react'
import { FINAL } from '../config/content'
import { CONTACT, LINKS, SOCIAL } from '../config/site'
import { asset, srcSet } from '../utils/assets'
import { trackEvent } from '../utils/analytics'
import { Reveal } from '../components/Reveal'
import './FinalCta.css'

const WIDE = 'assets/campaign/casa-verano-invierno-wide'
const WIDE_W = [1024, 1440, 1920, 2560] as const

const SOCIAL_ICON = { Instagram, Facebook, YouTube: Youtube } as const

export function FinalCta() {
  return (
    <section className="final" aria-labelledby="final-title">
      <div className="final__frame">
        <picture className="final__bg">
          <source type="image/avif" srcSet={srcSet(WIDE, WIDE_W, 'avif')} sizes="120vw" />
          <source type="image/webp" srcSet={srcSet(WIDE, WIDE_W, 'webp')} sizes="120vw" />
          <img
            src={asset(`${WIDE}-1920w.jpg`)}
            srcSet={srcSet(WIDE, WIDE_W, 'jpg')}
            sizes="120vw"
            alt=""
            width={1920}
            height={853}
            loading="lazy"
            decoding="async"
            draggable={false}
          />
        </picture>
        <div className="final__overlay" aria-hidden="true" />

        <div className="final__content">
          <Reveal className="final__copy" amount={0.3}>
            <img
              className="final__logo"
              src={asset('assets/brand/totaltech-logotipo-480w.png')}
              srcSet={`${asset('assets/brand/totaltech-logotipo-480w.png')} 480w, ${asset('assets/brand/totaltech-logotipo-720w.png')} 720w`}
              sizes="(max-width: 767px) 60vw, 300px"
              alt="Total Tech — Membrana Impermeable Atérmica"
              width={720}
              height={197}
              loading="lazy"
              decoding="async"
            />
            <h2 id="final-title" className="final__title display">
              {FINAL.title}
            </h2>
            <p className="final__claim">
              {FINAL.claimLine1} <span>{FINAL.claimLine2}</span>
            </p>
            <div className="final__ctas">
              <a
                className="btn btn--primary"
                href={LINKS.dondeComprar}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('click_donde_comprar', { location: 'final' })}
              >
                <MapPin size={18} aria-hidden="true" />
                {FINAL.ctaPrimary}
              </a>
              <a
                className="btn btn--ghost"
                href={asset(LINKS.fichaTecnica)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('click_ficha_tecnica', { location: 'final' })}
              >
                <FileText size={18} aria-hidden="true" />
                {FINAL.ctaSecondary}
              </a>
            </div>
          </Reveal>

          <Reveal className="final__contact" delay={0.15} amount={0.3}>
            <p className="eyebrow final__contact-label">{FINAL.contactLabel}</p>
            <ul className="final__contact-list">
              <li>
                <a href={`mailto:${CONTACT.email}`} onClick={() => trackEvent('click_contacto', { channel: 'email' })}>
                  <Mail size={18} aria-hidden="true" />
                  <span>{CONTACT.email}</span>
                </a>
              </li>
              <li>
                <a href={CONTACT.phoneHref} onClick={() => trackEvent('click_contacto', { channel: 'phone' })}>
                  <Phone size={18} aria-hidden="true" />
                  <span>{CONTACT.phoneDisplay}</span>
                </a>
              </li>
            </ul>
            <ul className="final__social" aria-label="Redes oficiales de Netcolor">
              {SOCIAL.map((s) => {
                const Icon = SOCIAL_ICON[s.name]
                return (
                  <li key={s.name}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Netcolor en ${s.name}`}
                      onClick={() => trackEvent('click_contacto', { channel: s.name.toLowerCase() })}
                    >
                      <Icon size={20} aria-hidden="true" />
                    </a>
                  </li>
                )
              })}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
