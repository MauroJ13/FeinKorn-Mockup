import { business } from '../data/content'
import { Icon } from './Icon'

// Fixierte Schnellaktionen auf dem Smartphone
export function MobileBar() {
  return (
    <nav className="mobile-bar" aria-label="Schnellaktionen">
      <a href={business.phoneHref}>
        <Icon name="phone" />
        <span>Anrufen</span>
      </a>
      <a href="#besuch">
        <Icon name="pin" />
        <span>Route</span>
      </a>
      <a href="#mittag" className="mobile-bar__primary">
        <Icon name="clock" />
        <span>Mittagsmenü</span>
      </a>
    </nav>
  )
}
