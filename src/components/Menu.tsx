import { useState } from 'react'
import { images, menu } from '../data/content'
import { Photo } from './Photo'

export function Menu() {
  const [activeId, setActiveId] = useState(menu[0].id)
  const category = menu.find((c) => c.id === activeId) ?? menu[0]

  return (
    <section className="section" id="karte">
      <div className="container menu">
        <div className="menu__visual" data-reveal>
          <Photo src={images.pastries} alt="Frische Backwaren auf einem Blech" className="menu__photo" />
          <div className="menu__badge">
            <strong>06:30</strong>
            <span>Die ersten Gipfeli kommen aus dem Ofen</span>
          </div>
        </div>

        <div className="menu__content" data-reveal>
          <p className="eyebrow">Karte</p>
          <h2 className="section-title">
            Für den Morgen, <em>die Pause</em> und dazwischen.
          </h2>

          <div className="pill-tabs" role="tablist" aria-label="Kategorie wählen">
            {menu.map((c) => (
              <button
                key={c.id}
                type="button"
                role="tab"
                aria-selected={c.id === activeId}
                className={`pill-tab ${c.id === activeId ? 'is-active' : ''}`}
                onClick={() => setActiveId(c.id)}
              >
                {c.label}
              </button>
            ))}
          </div>

          <ul className="menu__list" role="tabpanel" key={category.id}>
            {category.items.map((item) => (
              <li className="menu-item" key={item.name}>
                <div className="menu-item__main">
                  <span className="menu-item__name">
                    {item.name}
                    {item.tag && <em className="menu-item__tag">{item.tag}</em>}
                  </span>
                  <span className="menu-item__dots" aria-hidden="true" />
                  <span className="menu-item__price">{item.price}</span>
                </div>
                {item.note && <p className="menu-item__note">{item.note}</p>}
              </li>
            ))}
          </ul>
          <p className="menu__foot">Preise in CHF, inkl. MwSt.</p>
        </div>
      </div>
    </section>
  )
}
