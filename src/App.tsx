import { Brunch } from './components/Brunch'
import { Events } from './components/Events'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Lunch } from './components/Lunch'
import { Marquee } from './components/Marquee'
import { Menu } from './components/Menu'
import { MobileBar } from './components/MobileBar'
import { Offers } from './components/Offers'
import { Story } from './components/Story'
import { Visit } from './components/Visit'
import { useOpenStatus } from './hooks/useOpenStatus'
import { useReveal } from './hooks/useReveal'

export default function App() {
  const status = useOpenStatus()
  useReveal()

  return (
    <>
      <a href="#angebot" className="skip-link">
        Zum Inhalt springen
      </a>
      <Header status={status} />
      <main>
        <Hero status={status} />
        <Marquee />
        <Offers />
        <Lunch todayIndex={status.todayIndex} />
        <Menu />
        <Brunch />
        <Events />
        <Story />
        <Visit status={status} />
      </main>
      <Footer />
      <MobileBar />
    </>
  )
}
