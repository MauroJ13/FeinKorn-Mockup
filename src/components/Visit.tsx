import { business, openingHours } from '../data/content'
import type { OpenStatus } from '../hooks/useOpenStatus'
import { Icon } from './Icon'

// Reihenfolge Montag → Sonntag
const order = [1, 2, 3, 4, 5, 6, 0]

export function Visit({ status }: { status: OpenStatus }) {
  return (
    <section className="section" id="besuch">
      <div className="container visit">
        <div className="visit__hours" data-reveal>
          <p className="eyebrow">Besuch</p>
          <h2 className="section-title">
            Wir freuen uns <em>auf Sie.</em>
          </h2>
          <p className={`visit__status ${status.isOpen ? 'is-open' : ''}`}>
            <span className="dot" aria-hidden="true" /> {status.label} · {status.detail}
          </p>

          <table className="hours">
            <caption className="sr-only">Öffnungszeiten</caption>
            <tbody>
              {order.map((i) => {
                const d = openingHours[i]
                const isToday = i === status.todayIndex
                return (
                  <tr key={d.label} className={isToday ? 'is-today' : ''}>
                    <th scope="row">
                      {d.label}
                      {isToday && <span className="hours__today">Heute</span>}
                    </th>
                    <td>{d.open && d.close ? `${d.open} – ${d.close}` : 'Geschlossen'}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>

        <div className="visit__contact" data-reveal>
          <div className="map" aria-hidden="true">
            <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice">
              <rect width="400" height="260" fill="#e9e0d2" />
              <path d="M-10 190 C 80 150, 160 210, 250 170 S 380 120, 420 140" stroke="#cfdbe0" strokeWidth="26" fill="none" />
              <g stroke="#fbf7f1" strokeWidth="10" fill="none" strokeLinecap="round">
                <path d="M0 70 H400" />
                <path d="M120 0 V260" />
                <path d="M290 0 L250 260" />
                <path d="M0 120 L400 40" />
              </g>
              <g stroke="#fbf7f1" strokeWidth="4" fill="none">
                <path d="M0 30 H400" />
                <path d="M200 0 V260" />
                <path d="M40 0 V260" />
                <path d="M350 0 V260" />
              </g>
              <rect x="135" y="85" width="50" height="34" rx="4" fill="#ddd1bf" />
              <rect x="215" y="90" width="60" height="44" rx="4" fill="#ddd1bf" />
              <rect x="300" y="60" width="40" height="50" rx="4" fill="#ddd1bf" />
              <circle cx="200" cy="112" r="28" fill="#e0a43a" opacity=".25" className="map__pulse" />
            </svg>
            <span className="map__pin">
              <Icon name="pin" size={22} />
            </span>
          </div>

          <div className="contact-card">
            <div className="contact-card__row">
              <Icon name="pin" />
              <div>
                <strong>{business.street}</strong>
                <span>{business.city}</span>
              </div>
            </div>
            <div className="contact-card__row">
              <Icon name="phone" />
              <a href={business.phoneHref}>{business.phoneDisplay}</a>
            </div>
            <div className="contact-card__row">
              <Icon name="mail" />
              <a href={`mailto:${business.email}`}>{business.email}</a>
            </div>
            <a href={business.mapsHref} className="btn btn--dark contact-card__cta" target="_blank" rel="noreferrer">
              Route planen <Icon name="arrow" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
