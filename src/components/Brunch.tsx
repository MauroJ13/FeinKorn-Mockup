import { brunch, business, images } from '../data/content'
import { Icon } from './Icon'
import { Photo } from './Photo'

export function Brunch() {
  return (
    <section className="brunch" id="brunch">
      <div className="container brunch__inner">
        <div className="brunch__media" data-reveal>
          <Photo src={images.brunch} alt="Gedeckter Brunch-Tisch mit Gebäck" className="brunch__photo" />
        </div>

        <div className="brunch__content" data-reveal>
          <p className="eyebrow eyebrow--light">Sonntagsbrunch</p>
          <h2 className="section-title section-title--light">
            Der Sonntag, <em>wie er sein sollte.</em>
          </h2>

          <div className="brunch__facts">
            <div>
              <Icon name="calendar" />
              <span>{brunch.day}</span>
            </div>
            <div>
              <Icon name="clock" />
              <span>{brunch.time}</span>
            </div>
            <div className="brunch__price">
              {brunch.price}
              <small>pro Person</small>
            </div>
          </div>

          <ul className="brunch__list">
            {brunch.includes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="brunch__kids">{brunch.kids}</p>

          <div className="brunch__ctas">
            <a href={business.phoneHref} className="btn btn--accent">
              <Icon name="phone" /> Jetzt reservieren
            </a>
            <a href={`mailto:${business.email}?subject=Brunch-Reservation`} className="btn btn--ghost-light">
              <Icon name="mail" /> Per E-Mail anfragen
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
