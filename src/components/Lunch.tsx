import { useState } from 'react'
import { lunchPrices, lunchWeek } from '../data/content'
import { Icon } from './Icon'

export function Lunch({ todayIndex }: { todayIndex: number }) {
  // Montag–Freitag: heutigen Tag vorwählen, sonst Montag
  const initial = todayIndex >= 1 && todayIndex <= 5 ? todayIndex - 1 : 0
  const [active, setActive] = useState(initial)
  const day = lunchWeek[active]

  return (
    <section className="section section--tint" id="mittag">
      <div className="container lunch">
        <div className="lunch__intro" data-reveal>
          <p className="eyebrow">Mittagstisch · Mo – Fr, 11:30 – 14:00</p>
          <h2 className="section-title">
            Diese Woche <em>auf dem Teller.</em>
          </h2>
          <p className="lead">
            Zwei Menüs pro Tag, frisch gekocht. Inklusive Salat vom Buffet oder Tagessuppe – auch zum Mitnehmen.
          </p>
          <dl className="lunch__prices">
            <div>
              <dt>Menü Klassik</dt>
              <dd>{lunchPrices.classic}</dd>
            </div>
            <div>
              <dt>Menü Vegi</dt>
              <dd>{lunchPrices.veggie}</dd>
            </div>
          </dl>
        </div>

        <div className="lunch__board" data-reveal>
          <div className="tabs" role="tablist" aria-label="Wochentag wählen">
            {lunchWeek.map((d, i) => (
              <button
                key={d.day}
                role="tab"
                type="button"
                aria-selected={i === active}
                className={`tab ${i === active ? 'is-active' : ''}`}
                onClick={() => setActive(i)}
              >
                <span className="tab__short">{d.short}</span>
                <span className="tab__date">{d.date}</span>
                {i === initial && todayIndex >= 1 && todayIndex <= 5 && <span className="tab__today">Heute</span>}
              </button>
            ))}
          </div>

          <div className="lunch__dishes" role="tabpanel" key={day.day}>
            <p className="lunch__day">
              {day.day}, {day.date}
            </p>
            <article className="dish">
              <span className="dish__label">Klassik</span>
              <h3>{day.classic.name}</h3>
              <p>{day.classic.detail}</p>
              <span className="dish__price">{lunchPrices.classic}</span>
            </article>
            <article className="dish">
              <span className="dish__label dish__label--veg">
                <Icon name="leaf" size={14} /> Vegi
              </span>
              <h3>{day.veggie.name}</h3>
              <p>{day.veggie.detail}</p>
              <span className="dish__price">{lunchPrices.veggie}</span>
            </article>
            <p className="lunch__note">Allergene und Herkunft der Zutaten erfahren Sie gerne bei unserem Team.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
