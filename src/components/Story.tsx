import { images, stats } from '../data/content'
import { Photo } from './Photo'

export function Story() {
  return (
    <section className="section section--tint" id="geschichte">
      <div className="container story">
        <div className="story__media" data-reveal>
          <Photo src={images.interior} alt="Gäste im hellen Café-Raum" className="story__photo" />
        </div>
        <div className="story__content" data-reveal>
          <p className="eyebrow">Über uns</p>
          <blockquote className="story__quote">
            «Gutes Brot braucht vor allem eines: Zeit. Die nehmen wir uns – jede Nacht aufs Neue.»
          </blockquote>
          <p className="lead">
            Feinkorn ist Backstube, Kaffeebar und Treffpunkt in einem. Wir backen mit Mehl aus kleinen Mühlen der
            Region, kochen mittags mit dem, was die Saison bringt, und freuen uns über jeden Gast – ob für einen
            schnellen Espresso oder einen langen Sonntag.
          </p>
          <dl className="stats">
            {stats.map((s) => (
              <div key={s.label}>
                <dt>{s.value}</dt>
                <dd>{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
