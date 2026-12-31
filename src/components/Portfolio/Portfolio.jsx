import { useState } from 'react'
import useInView from '../../hooks/useInView.js'
import AccentText from '../shared/AccentText.jsx'
import ProjectCard from './ProjectCard.jsx'
import ProjectShowcase from './ProjectShowcase.jsx'
import { projects } from './projects.js'
import './Portfolio.css'

const formatNumber = (number) => String(number).padStart(2, '0')

export default function Portfolio() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [sectionRef, inView] = useInView()
  const project = projects[activeIndex]
  const number = formatNumber(activeIndex + 1)
  const themeStyle = {
    '--portfolio-accent': project.theme.accent,
    '--portfolio-highlight': project.theme.highlight,
  }

  return (
    <section
      ref={sectionRef}
      className={`portfolio${inView ? ' portfolio--visible' : ''}`}
      id="portfolio"
      style={themeStyle}
      aria-labelledby="portfolio-title"
    >
      <div className="portfolio__inner">
        <header className="portfolio__header">
          <div className="portfolio__heading">
            <h2 className="portfolio__title" id="portfolio-title">
              Our <AccentText>Portfolio</AccentText>
            </h2>
            <p className="portfolio__counter" aria-live="polite">
              — {number} / {formatNumber(projects.length)}
            </p>
          </div>

          <div className="portfolio__filters" role="group" aria-label="Choose a project">
            {projects.map(({ id, name }, index) => (
              <button
                key={id}
                className="portfolio__filter"
                type="button"
                aria-pressed={index === activeIndex}
                onClick={() => setActiveIndex(index)}
              >
                {name}
              </button>
            ))}
          </div>
        </header>

        <div className="portfolio__grid">
          <ProjectCard key={`card-${project.id}`} project={project} number={number} />
          <ProjectShowcase key={`showcase-${project.id}`} project={project} />
        </div>
      </div>
    </section>
  )
}
