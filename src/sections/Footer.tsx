import { Instagram, Facebook, Youtube, ArrowUpRight } from 'lucide-react'
import { CONTACT, LINKS, NAV, SITE, SOCIAL } from '../config/site'
import { asset } from '../utils/assets'
import { useScrollTo } from '../hooks/useScrollTo'
import { trackEvent } from '../utils/analytics'
import './Footer.css'

const SOCIAL_ICON = { Instagram, Facebook, YouTube: Youtube } as const

export function Footer() {
  const scrollTo = useScrollTo()
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <img src={asset('assets/brand/netcolor-logo-white.png')} alt="Netcolor" width={393} height={50} loading="lazy" />
          <p>
            {SITE.productName} · {SITE.productSubtitle}
          </p>
        </div>

        <nav className="footer__nav" aria-label="Secciones (pie)">
          <ul>
            {NAV.map((n) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    scrollTo(n.id)
                  }}
                >
                  {n.label}
                </a>
              </li>
            ))}
            <li>
              <a href={LINKS.dondeComprar} target="_blank" rel="noopener noreferrer" onClick={() => trackEvent('click_donde_comprar', { location: 'footer' })}>
                Dónde comprar <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </li>
          </ul>
        </nav>

        <div className="footer__contact">
          <a href={`mailto:${CONTACT.email}`} onClick={() => trackEvent('click_contacto', { channel: 'email_footer' })}>
            {CONTACT.email}
          </a>
          <a href={CONTACT.phoneHref} onClick={() => trackEvent('click_contacto', { channel: 'phone_footer' })}>
            {CONTACT.phoneDisplay}
          </a>
          <a href={LINKS.webNetcolor} target="_blank" rel="noopener noreferrer">
            www.netcolor.com.ar <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <ul className="footer__social" aria-label="Redes oficiales de Netcolor">
            {SOCIAL.map((s) => {
              const Icon = SOCIAL_ICON[s.name]
              return (
                <li key={s.name}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={`Netcolor en ${s.name}`}>
                    <Icon size={18} aria-hidden="true" />
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
      <div className="container footer__legal">
        <span>© {year} Netcolor. Todos los derechos reservados.</span>
        <a href={asset(LINKS.fichaTecnica)} target="_blank" rel="noopener noreferrer">
          Ficha técnica (PDF)
        </a>
      </div>
    </footer>
  )
}
