import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, MapPin } from 'lucide-react'
import { LINKS, NAV } from '../config/site'
import { asset } from '../utils/assets'
import { useScrollTo } from '../hooks/useScrollTo'
import { useLockBody } from '../hooks/useLockBody'
import { trackEvent } from '../utils/analytics'
import './Header.css'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const scrollTo = useScrollTo()
  useLockBody(open)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    setOpen(false)
    scrollTo(id)
  }

  return (
    <header className={`header${scrolled || open ? ' is-scrolled' : ''}`}>
      <div className="header__inner">
        <a
          className="header__brand"
          href="#top"
          aria-label="Netcolor — volver al inicio"
          onClick={(e) => {
            e.preventDefault()
            setOpen(false)
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
        >
          <img src={asset('assets/brand/netcolor-logo-white.png')} alt="Netcolor" width={393} height={50} />
        </a>

        <nav className="header__nav" aria-label="Secciones">
          <ul>
            {NAV.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} onClick={go(item.id)}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header__actions">
          <a
            className="btn btn--light btn--sm header__cta"
            href={LINKS.dondeComprar}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('click_donde_comprar', { location: 'header' })}
          >
            <MapPin size={16} aria-hidden="true" />
            <span>Dónde comprar</span>
          </a>
          <button
            type="button"
            className="header__toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            className="header__mobile"
            aria-label="Secciones"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <ul>
              {NAV.map((item, i) => (
                <li key={item.id} style={{ transitionDelay: `${i * 30}ms` }}>
                  <a href={`#${item.id}`} onClick={go(item.id)}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="header__mobile-actions">
              <a
                className="btn btn--primary"
                href={LINKS.dondeComprar}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('click_donde_comprar', { location: 'menu' })}
              >
                <MapPin size={18} aria-hidden="true" />
                Dónde comprar
              </a>
              <a
                className="btn btn--ghost"
                href={asset(LINKS.fichaTecnica)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('click_ficha_tecnica', { location: 'menu' })}
              >
                Ficha técnica (PDF)
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
