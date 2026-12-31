import { useState } from 'react'
import useInView from '../../hooks/useInView.js'
import WeekStep from './WeekStep.jsx'
import { assurances, weeks } from './weeks.js'
import './Roadmap.css'

export default function Roadmap() {
  const [activeIndex, setActiveIndex] = useState(null)
  const [headerRef, headerInView] = useInView()
  const reachedIndex = activeIndex ?? weeks.length - 1

  return (
    <section className="roadmap" id="roadmap" aria-labelledby="roadmap-title">
      <div className="roadmap__inner">
        <header ref={headerRef} className={`roadmap__header${headerInView ? ' roadmap__header--visible' : ''}`}>
          <p className="roadmap__badge">4-Week Roadmap</p>
          <h2 className="roadmap__title" id="roadmap-title">
            Live in <span>4 weeks</span>. Not 4 months.
          </h2>
          <p className="roadmap__intro">
            Your CRO-optimized landing page, planned week by week from audit to launch.
          </p>
        </header>

        <ol className="roadmap__weeks">
          {weeks.map((week, index) => (
            <WeekStep
              key={week.id}
              week={week}
              index={index}
              isActive={index === activeIndex}
              isReached={index <= reachedIndex}
              isPassed={index < reachedIndex}
              onSelect={() => setActiveIndex(index)}
              onClear={() => setActiveIndex(null)}
            />
          ))}
        </ol>

        <ul className="roadmap__assurances">
          {assurances.map((assurance) => (
            <li key={assurance}>
              <svg viewBox="0 0 12 10" aria-hidden="true">
                <path d="m1 5.5 3.2 3L11 1" />
              </svg>
              {assurance}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
