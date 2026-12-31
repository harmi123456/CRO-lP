import { useEffect, useRef, useState } from 'react'
import useMediaQuery from '../../hooks/useMediaQuery.js'
import { carouselSlides } from './slides.js'

const AUTOPLAY_DELAY = 4000
const SWIPE_DISTANCE = 40
const POSITIONS = ['center', 'right', 'left']
const COUNT = carouselSlides.length

export default function ShowcaseCarousel() {
  const [active, setActive] = useState(1)
  const [autoplay, setAutoplay] = useState(true)
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
  const swipeStart = useRef(null)

  useEffect(() => {
    if (!autoplay || reducedMotion) return undefined
    const timer = setInterval(() => setActive((current) => (current + 1) % COUNT), AUTOPLAY_DELAY)
    return () => clearInterval(timer)
  }, [autoplay, reducedMotion])

  // Autoplay stops for good once the visitor takes control.
  const goTo = (index) => {
    setAutoplay(false)
    setActive((index + COUNT) % COUNT)
  }

  const handlePointerUp = (event) => {
    if (swipeStart.current === null) return
    const distance = event.clientX - swipeStart.current
    swipeStart.current = null
    if (Math.abs(distance) >= SWIPE_DISTANCE) goTo(active + (distance < 0 ? 1 : -1))
  }

  return (
    <div className="carousel" role="group" aria-roledescription="carousel" aria-label="Shopify store designs">
      <div
        className="carousel__stage"
        onPointerDown={(event) => {
          swipeStart.current = event.clientX
        }}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          swipeStart.current = null
        }}
      >
        {carouselSlides.map(({ src, width, height, alt }, index) => {
          const position = POSITIONS[(index - active + COUNT) % COUNT]
          return (
            <img
              key={src}
              className={`phone carousel__card carousel__card--${position}`}
              src={src}
              width={width}
              height={height}
              alt={alt}
              aria-hidden={position !== 'center'}
              draggable="false"
            />
          )
        })}
      </div>

      <div className="carousel__dots">
        {carouselSlides.map(({ src, alt }, index) => (
          <button
            key={src}
            type="button"
            className="carousel__dot"
            aria-label={`Show slide ${index + 1}: ${alt}`}
            aria-current={index === active || undefined}
            onClick={() => goTo(index)}
          />
        ))}
      </div>
    </div>
  )
}
