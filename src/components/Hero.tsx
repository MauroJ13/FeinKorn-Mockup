import { business, images, openingHours } from '../data/content'
import type { OpenStatus } from '../hooks/useOpenStatus'
import { Icon } from './Icon'
import { Photo } from './Photo'

export function Hero({ status }: { status: OpenStatus }) {
  const today = openingHours[status.todayIndex]

  return (
    <section className="hero" id="top">
      <Photo src={images.hero} alt="" className="hero__bg" eager />
      <div className="hero__shade" aria-hidden="true" />

      <div className="container hero__inner">
        <div className="hero__content">
          <p className="eyebrow eyebrow--light hero__eyebrow">{business.tagline}</p>
          <h1 className="hero__title">
            Gebacken, <br />
            bevor die Stadt <em>erwacht.</em>
          </h1>
          <p className="hero__lead">
            Sauerteigbrot mit Geduld, Kaffee mit Herkunft und ein Mittagstisch, der sich nach der Saison richtet.
          </p>

          <div className="hero__ctas">
            <a href="#mittag" className="btn btn--accent">
              Mittagsmenü dieser Woche <Icon name="arrow" />
            </a>
            <a href="#besuch" className="btn btn--ghost-light">
              <Icon name="pin" /> Route & Kontakt
            </a>
          </div>
        </div>

        <aside className="hero__card" aria-label="Heute">
          <div className="hero__card-row">
            <span className={`dot ${status.isOpen ? 'dot--open' : ''}`} aria-hidden="true" />
            <div>
              <strong>{status.label}</strong>
              <span>{status.detail}</span>
            </div>
          </div>
          <div className="hero__card-row">
            <Icon name="clock" />
            <div>
              <strong>Heute, {today.label}</strong>
              <span>{today.open && today.close ? `${today.open} – ${today.close} Uhr` : 'Ruhetag'}</span>
            </div>
          </div>
          <div className="hero__card-row">
            <Icon name="pin" />
            <div>
              <strong>{business.street}</strong>
              <span>{business.city}</span>
            </div>
          </div>
        </aside>
      </div>

      <a href="#angebot" className="hero__scroll" aria-label="Weiter nach unten">
        <span />
      </a>
    </section>
  )
}
