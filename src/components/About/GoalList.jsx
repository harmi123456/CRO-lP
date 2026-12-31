import { useState } from 'react'
import { goals } from './goals.js'

export default function GoalList({ ref, activeIndex, onSelect }) {
  const [closedIndex, setClosedIndex] = useState(null)

  if (closedIndex !== null && closedIndex !== activeIndex) setClosedIndex(null)

  const handleClick = (index) => {
    if (index !== activeIndex) {
      onSelect(index)
      return
    }
    setClosedIndex(closedIndex === index ? null : index)
  }

  return (
    <ul ref={ref} className="goal-list">
      {goals.map(({ id, title, description }, index) => {
        const isOpen = index === activeIndex && index !== closedIndex
        return (
          <li key={id} className={`goal${isOpen ? ' goal--active' : ''}`}>
            <h3 className="goal__heading">
              <button
                className="goal__button"
                type="button"
                aria-expanded={isOpen}
                aria-controls={`goal-${id}`}
                onClick={() => handleClick(index)}
              >
                {title}
                <span className="goal__icon" aria-hidden="true" />
              </button>
            </h3>
            <div className="goal__panel" id={`goal-${id}`}>
              <p className="goal__description">{description}</p>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
