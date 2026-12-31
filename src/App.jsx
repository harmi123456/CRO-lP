import About from './components/About/About.jsx'
import BeforeAfter from './components/BeforeAfter/BeforeAfter.jsx'
import Footer from './components/Footer/Footer.jsx'
import FreeAudit from './components/FreeAudit/FreeAudit.jsx'
import Header from './components/Header/Header.jsx'
import Hero from './components/Hero/Hero.jsx'
import HowItWorks from './components/HowItWorks/HowItWorks.jsx'
import Portfolio from './components/Portfolio/Portfolio.jsx'
import Roadmap from './components/Roadmap/Roadmap.jsx'
import FourWeeks from './components/FourWeeks/FourWeeks.jsx'
import FaqChat from './components/FaqChat/FaqChat.jsx'
import ServiceMarquee from './components/ServiceMarquee/ServiceMarquee.jsx'
import Testimonials from './components/Testimonials/Testimonials.jsx'
import useSmoothAnchors from './hooks/useSmoothAnchors.js'

export default function App() {
  useSmoothAnchors()

  return (
    <>
      <Header />
      <main>
        <Hero />
        <ServiceMarquee />
        <Portfolio />
        <About />
        <BeforeAfter />
        <HowItWorks />
        {/* <Roadmap /> */}
        <FourWeeks />
        <Testimonials />
        <FaqChat />
        <FreeAudit />
      </main>
      <Footer />
    </>
  )
}
