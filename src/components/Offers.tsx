import { offers } from '../data/content'
import { Photo } from './Photo'

export function Offers() {
  return (
    <section className="section" id="angebot">
      <div className="container">
        <div className="section-head" data-reveal>
          <p className="eyebrow">Unser Angebot</p>
          <h2 className="section-title">
            Drei Dinge, die wir <em>richtig gut</em> machen.
          </h2>
        </div>

        <div className="offers">
          {offers.map((offer, i) => (
            <article className="offer" key={offer.title} data-reveal style={{ transitionDelay: `${i * 90}ms` }}>
              <Photo src={offer.image} alt={offer.alt} className="offer__photo" />
              <div className="offer__body">
                <p className="offer__kicker">{offer.kicker}</p>
                <h3>{offer.title}</h3>
                <p>{offer.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
