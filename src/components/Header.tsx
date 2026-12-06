import { useEffect, useState } from 'react'
import { business, navLinks } from '../data/content'
import type { OpenStatus } from '../hooks/useOpenStatus'
import { Icon } from './Icon'
import { Logo } from './Logo'

export function Header({ status }: { status: OpenStatus }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className={`header ${scrolled ? 'header--solid' : ''} ${open ? 'header--open' : ''}`}>
      <div className="container header__inner">
        <Logo light={!scrolled && !open} />

        <nav className="header__nav" aria-label="Hauptnavigation">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="header__link">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="header__actions">
          <span className={`status-pill ${status.isOpen ? 'status-pill--open' : ''}`}>
            <i aria-hidden="true" />
            {status.label}
          </span>
          <a href="#brunch" className="btn btn--small btn--accent header__cta">
            Tisch reservieren
          </a>
          <button
            type="button"
            className="header__burger"
            aria-label={open ? 'Menü schliessen' : 'Menü öffnen'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? 'close' : 'menu'} size={24} />
          </button>
        </div>
      </div>

      <div id="mobile-menu" className="mobile-menu" hidden={!open}>
        <nav className="container mobile-menu__nav" aria-label="Mobile Navigation">
          {navLinks.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              style={{ transitionDelay: `${80 + i * 45}ms` }}
            >
              <span>0{i + 1}</span>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="container mobile-menu__foot">
          <p>
            {status.label} · {status.detail}
          </p>
          <a href={business.phoneHref} className="btn btn--accent">
            <Icon name="phone" /> {business.phoneDisplay}
          </a>
        </div>
      </div>
    </header>
  )
}
