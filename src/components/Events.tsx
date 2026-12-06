import { events } from '../data/content'
import { Icon } from './Icon'

export function Events() {
  return (
    <section className="section" id="events">
      <div className="container">
        <div className="section-head section-head--row" data-reveal>
          <div>
            <p className="eyebrow">Demnächst</p>
            <h2 className="section-title">
              Anlässe & <em>Workshops</em>
            </h2>
          </div>
          <p className="lead section-head__aside">
            Was, wann und wie – auf einen Blick. Vergangene Anlässe verschwinden automatisch.
          </p>
        </div>

        <div className="events">
          {events.map((event, i) => (
            <article className="event" key={event.title} data-reveal style={{ transitionDelay: `${i * 90}ms` }}>
              <div className="event__date" aria-label={`${event.day}. ${event.month}`}>
                <strong>{event.day}</strong>
                <span>{event.month}</span>
              </div>
              <div className="event__body">
                <p className="event__time">
                  <Icon name="clock" size={15} /> {event.time}
                </p>
                <h3>{event.title}</h3>
                <p>{event.text}</p>
                <div className="event__foot">
                  <span className="event__label">{event.label}</span>
                  <a href="#besuch" className="event__link">
                    Mehr erfahren <Icon name="arrow" size={16} />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
