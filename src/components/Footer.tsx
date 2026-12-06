import { business, navLinks } from '../data/content'
import { Logo } from './Logo'

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <Logo light />
          <p>{business.tagline}</p>
        </div>
        <nav className="footer__nav" aria-label="Fusszeile">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="footer__contact">
          <span>
            {business.street}, {business.city}
          </span>
          <a href={business.phoneHref}>{business.phoneDisplay}</a>
          <a href={`mailto:${business.email}`}>{business.email}</a>
        </div>
      </div>
      <div className="container footer__bottom">
        <span>© {new Date().getFullYear()} Feinkorn</span>
        <span>Demo-Mockup · fiktiver Betrieb · Fotos: Unsplash</span>
      </div>
    </footer>
  )
}
