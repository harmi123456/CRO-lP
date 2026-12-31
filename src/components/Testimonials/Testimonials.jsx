import { useRef, useState } from 'react'
import useInView from '../../hooks/useInView.js'
import AccentText from '../shared/AccentText.jsx'
import ArrowSwap from '../shared/ArrowSwap.jsx'
import { QUOTE_PATH } from '../shared/QuoteIcon.jsx'
import SectionBadge from '../shared/SectionBadge.jsx'
import SliderDots from '../shared/SliderDots.jsx'
import TestimonialCard from './TestimonialCard.jsx'
import { testimonials } from './testimonials.js'
import useLoopSlider from './useLoopSlider.js'
import './Testimonials.css'

const COUNT = testimonials.length
const MAX_VISIBLE = 3
const SWIPE_DISTANCE = 40
const loopedTestimonials = [...testimonials, ...testimonials, ...testimonials]
const dotLabels = testimonials.map(({ name }) => `Show testimonial from ${name}`)

function Arrow({ direction, label, onClick }) {
  return (
    <button type="button" className="slider-arrow" aria-label={label} onClick={onClick}>
      <ArrowSwap
        path={direction === 'prev' ? 'M20 12H4.5M11 5l-7 7 7 7' : 'M4 12h15.5M13 5l7 7-7 7'}
        reverse={direction === 'prev'}
      />
    </button>
  )
}

export default function Testimonials() {
  const [sectionRef, isVisible] = useInView(0.25)
  const [isHovered, setIsHovered] = useState(false)
  const [isFocused, setIsFocused] = useState(false)
  const swipeStart = useRef(null)
  const { trackRef, index, active, animate, moveBy, handleTransitionEnd } = useLoopSlider(
    COUNT,
    isVisible && !isHovered && !isFocused,
  )

  const handlePointerUp = (event) => {
    if (swipeStart.current === null) return
    const distance = event.clientX - swipeStart.current
    swipeStart.current = null
    if (Math.abs(distance) >= SWIPE_DISTANCE) moveBy(distance < 0 ? 1 : -1)
  }

  return (
    <section
      className={`testimonials ${isVisible ? 'is-visible' : ''}`}
      id="testimonials"
      aria-labelledby="testimonials-title"
      ref={sectionRef}
    >
      <header className="testimonials__header">
        <SectionBadge iconPath={QUOTE_PATH}>Client Stories</SectionBadge>
        <h2 className="testimonials__title" id="testimonials-title">
          What Our <AccentText>Clients Say</AccentText>
        </h2>
        <p className="testimonials__intro">
          Real feedback from brands who trusted us to optimize, scale, and grow their stores.
        </p>
      </header>

      {/* Pauses under a mouse or keyboard focus so a quote never slides away mid-read. */}
      <div
        className="testimonials__slider"
        role="group"
        aria-roledescription="carousel"
        aria-label="Client testimonials"
        onPointerEnter={(event) => event.pointerType === 'mouse' && setIsHovered(true)}
        onPointerLeave={(event) => event.pointerType === 'mouse' && setIsHovered(false)}
        onFocus={(event) => event.target.matches(':focus-visible') && setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
      >
        <Arrow direction="prev" label="Previous testimonial" onClick={() => moveBy(-1)} />
        <div
          className="testimonials__viewport"
          onPointerDown={(event) => {
            swipeStart.current = event.clientX
          }}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => {
            swipeStart.current = null
          }}
        >
          <div
            className={`testimonials__track ${animate ? 'is-animating' : ''}`}
            style={{ '--index': index }}
            ref={trackRef}
            onTransitionEnd={handleTransitionEnd}
          >
            {loopedTestimonials.map((testimonial, position) => (
              <TestimonialCard
                key={position}
                {...testimonial}
                hidden={position < index || position >= index + MAX_VISIBLE}
              />
            ))}
          </div>
        </div>
        <Arrow direction="next" label="Next testimonial" onClick={() => moveBy(1)} />
        <SliderDots labels={dotLabels} active={active} onSelect={(target) => moveBy(target - active)} />
      </div>
    </section>
  )
}
