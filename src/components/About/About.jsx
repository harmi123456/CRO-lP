import useInView from '../../hooks/useInView.js'
import useStickySteps from '../../hooks/useStickySteps.js'
import GoalList from './GoalList.jsx'
import StoreDemo from './StoreDemo.jsx'
import { goals } from './goals.js'
import './About.css'

export default function About() {
  const [sectionRef, inView] = useInView()
  const { stageRef, listRef, activeIndex, goToStep } = useStickySteps(sectionRef, goals.length)

  return (
    <section
      ref={sectionRef}
      className={`about${inView ? ' about--visible' : ''}`}
      id="about"
      aria-labelledby="about-title"
    >
      <div ref={stageRef} className="about__stage" style={{ '--active-index': activeIndex }}>
        <div className="about__inner">
          <div className="about__content">
            <p className="about__badge">About Us</p>
            <h2 className="about__title" id="about-title">
              We see your store the way <em>shoppers</em> do.
            </h2>
            <p className="about__intro">
              ShopiScouts is a Shopify development company focused on conversion rate optimization. We find what holds
              shoppers back, then design and build the fix.
            </p>
            <GoalList ref={listRef} activeIndex={activeIndex} onSelect={goToStep} />
            <a className="about__link" href="#book-a-call">
              Book a Strategy Call
              <svg viewBox="0 0 16 12" aria-hidden="true">
                <path d="M1 6h14M10 1l5 5-5 5" />
              </svg>
            </a>
          </div>

          <StoreDemo activeIndex={activeIndex} />
        </div>
      </div>
    </section>
  )
}
