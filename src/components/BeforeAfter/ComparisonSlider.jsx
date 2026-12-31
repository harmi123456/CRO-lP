import { useRef, useState } from 'react'
import ComparisonScene from './ComparisonScene.jsx'

const KEY_STEP = 5

const clamp = (value) => Math.min(Math.max(value, 0), 100)

export default function ComparisonSlider({ comparison, position, isVisible, onPositionChange }) {
  const sliderRef = useRef(null)
  const [isDragging, setIsDragging] = useState(false)
  const { id, name, accent, before, after } = comparison

  const moveTo = (clientX) => {
    const { left, width } = sliderRef.current.getBoundingClientRect()
    onPositionChange(clamp(((clientX - left) / width) * 100))
  }

  const handlePointerDown = (event) => {
    if (event.button === 0) event.currentTarget.setPointerCapture(event.pointerId)
  }

  const handlePointerMove = (event) => {
    if (!event.currentTarget.hasPointerCapture(event.pointerId)) return
    setIsDragging(true)
    moveTo(event.clientX)
  }

  const handlePointerUp = (event) => {
    if (!event.currentTarget.hasPointerCapture(event.pointerId)) return
    moveTo(event.clientX)
  }

  const handleKeyDown = (event) => {
    const targets = {
      ArrowLeft: position - KEY_STEP,
      ArrowDown: position - KEY_STEP,
      ArrowRight: position + KEY_STEP,
      ArrowUp: position + KEY_STEP,
      Home: 0,
      End: 100,
    }
    if (!(event.key in targets)) return
    event.preventDefault()
    onPositionChange(clamp(targets[event.key]))
  }

  return (
    <div
      ref={sliderRef}
      className={`comparison${isDragging ? ' comparison--dragging' : ''}`}
      style={{ '--position': `${position}%`, '--accent': accent }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onLostPointerCapture={() => setIsDragging(false)}
    >
      <ComparisonScene label="Before" variant="before" screens={before} isVisible={isVisible} />
      <ComparisonScene key={id} label="After" variant="after" screens={after} isVisible={isVisible} />
      <div
        className="comparison__handle"
        role="slider"
        tabIndex={0}
        aria-label={`Compare ${name} before and after`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(position)}
        aria-valuetext={`${Math.round(100 - position)}% after`}
        onKeyDown={handleKeyDown}
      >
        <svg viewBox="0 0 24 12" aria-hidden="true">
          <path d="M6 1 1 6l5 5M18 1l5 5-5 5" />
        </svg>
      </div>
    </div>
  )
}
