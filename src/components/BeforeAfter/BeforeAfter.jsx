import { useState } from 'react'
import useInView from '../../hooks/useInView.js'
import AccentText from '../shared/AccentText.jsx'
import ComparisonSlider from './ComparisonSlider.jsx'
import { comparisons, improvements } from './comparisons.js'
import './BeforeAfter.css'

const START_POSITION = 100
const REST_POSITION = 42

export default function BeforeAfter() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [draggedPosition, setDraggedPosition] = useState(null)
  const [sectionRef, inView] = useInView(0.35)
  const position = draggedPosition ?? (inView ? REST_POSITION : START_POSITION)

  return (
    <section
      ref={sectionRef}
      className={`before-after${inView ? ' before-after--visible' : ''}`}
      id="before-after"
      aria-labelledby="before-after-title"
    >
      <div className="before-after__inner">
        <header className="before-after__header">
          <div>
            <h2 className="before-after__title" id="before-after-title">
              Before &amp; <AccentText>After</AccentText>
            </h2>
            <p className="before-after__intro">Drag the handle to see a store become easier to shop.</p>
          </div>
          <div className="before-after__filters" role="group" aria-label="Choose a store">
            {comparisons.map(({ id, name }, index) => (
              <button
                key={id}
                className="before-after__filter"
                type="button"
                aria-pressed={index === activeIndex}
                onClick={() => setActiveIndex(index)}
              >
                {name}
              </button>
            ))}
          </div>
        </header>

        <ComparisonSlider
          comparison={comparisons[activeIndex]}
          position={position}
          isVisible={inView}
          onPositionChange={setDraggedPosition}
        />

        <ul className="before-after__improvements">
          {improvements.map(({ title, before, after }, index) => {
            const isImproved = position < ((index + 0.5) / improvements.length) * 100
            return (
              <li key={title} className={`improvement${isImproved ? ' improvement--improved' : ''}`}>
                <h3 className="improvement__title">{title}</h3>
                <div className="improvement__states">
                  <p className="improvement__state improvement__state--before">{before}</p>
                  <p className="improvement__state improvement__state--after">{after}</p>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
