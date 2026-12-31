import { useState } from 'react'
import StarIcon from './StarIcon.jsx'

const POSITIONS = ['center', 'right', 'left']

export default function ProjectShowcase({ project }) {
  const [front, setFront] = useState(0)
  const { screens, highlight, note } = project

  return (
    <div className="project-showcase">
      <p className="project-showcase__chip project-showcase__chip--highlight">
        <StarIcon />
        {highlight}
      </p>

      <div className="project-showcase__stage">
        {screens.map(({ src, alt }, index) => {
          const position = POSITIONS[(index - front + screens.length) % screens.length]
          return (
            <div key={src} className={`device device--${position}`}>
              <img className="device__screen" src={src} alt={alt} width="480" height="1027" draggable="false" />
            </div>
          )
        })}
      </div>

      <div className="project-showcase__chip project-showcase__chip--dots" role="group" aria-label="Choose a screen">
        {screens.map(({ src, label }, index) => (
          <button
            key={src}
            className="project-showcase__dot"
            type="button"
            aria-label={`Show ${label} screen`}
            aria-pressed={index === front}
            onClick={() => setFront(index)}
          />
        ))}
      </div>

      <p className="project-showcase__chip project-showcase__chip--note">{note}</p>
    </div>
  )
}
