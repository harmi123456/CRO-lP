import useInView from '../../hooks/useInView.js'
import AccentText from '../shared/AccentText.jsx'
import CornerShape from '../shared/CornerShape.jsx'
import CtaButton from '../shared/CtaButton.jsx'
import SectionBadge from '../shared/SectionBadge.jsx'
import { HorizontalWave, VerticalWave } from './ProcessWave.jsx'
import { steps } from './steps.jsx'
import './HowItWorks.css'

export default function HowItWorks() {
  const [stageRef, isVisible] = useInView(0.25)

  return (
    <section className="process" id="how-it-works" aria-labelledby="process-title">
      <CornerShape position="top-left" />
      <CornerShape position="bottom-right" />

      <header className="process__header">
        <SectionBadge>How it works</SectionBadge>
        <h2 className="process__title" id="process-title">
          Our Working <AccentText>Process</AccentText>
        </h2>
        <p className="process__intro">
          A straightforward, results-focused process to build, optimize, and scale your Shopify store.
        </p>
      </header>

      <div className={`process__stage ${isVisible ? 'is-visible' : ''}`} ref={stageRef}>
        <HorizontalWave />
        <VerticalWave />
        <ol className="process__steps">
          {steps.map(({ title, description, icon }, index) => (
            <li className="process__step" key={title} style={{ '--step': index }}>
              <div className="process__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24">{icon}</svg>
                <span className="process__number">{String(index + 1).padStart(2, '0')}</span>
              </div>
              <div className="process__text">
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <CtaButton className="process__cta" />
    </section>
  )
}
