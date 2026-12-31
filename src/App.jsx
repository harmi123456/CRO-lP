import About from './components/About/About.jsx'
import BeforeAfter from './components/BeforeAfter/BeforeAfter.jsx'
import Hero from './components/Hero/Hero.jsx'
import Portfolio from './components/Portfolio/Portfolio.jsx'
import Roadmap from './components/Roadmap/Roadmap.jsx'
import FourWeeks from './components/FourWeeks/FourWeeks.jsx'
import FaqChat from './components/FaqChat/FaqChat.jsx'
import ServiceMarquee from './components/ServiceMarquee/ServiceMarquee.jsx'

export default function App() {
  return (
    <main>
      <Hero />
      <ServiceMarquee />
      <Portfolio />
      <About />
      <BeforeAfter />
      {/* <Roadmap /> */}
      <FourWeeks />
      <FaqChat />
    </main>
  )
}
