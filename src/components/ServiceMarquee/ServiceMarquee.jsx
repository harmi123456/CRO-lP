import { useEffect, useRef, useState } from 'react'
import useMediaQuery from '../../hooks/useMediaQuery.js'
import { services } from './services.js'
import './ServiceMarquee.css'

// The track moves by exactly one copy; the other keeps the bar full.
const COPIES = 2

export default function ServiceMarquee() {
  const viewportRef = useRef(null)
  const [centeredIndex, setCenteredIndex] = useState(null)
  const [hoveredIndex, setHoveredIndex] = useState(null)
  const isStatic = useMediaQuery('(prefers-reduced-motion: reduce)')
  // The same service is highlighted in every copy, so the loop restarts unnoticed.
  const activeIndex = hoveredIndex ?? (isStatic ? null : centeredIndex)

  useEffect(() => {
    if (isStatic) return undefined
    const viewport = viewportRef.current
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.find(({ isIntersecting }) => isIntersecting)
        if (entry) setCenteredIndex(Number(entry.target.dataset.index))
      },
      { root: viewport, rootMargin: '0px -49.9%' },
    )
    viewport.querySelectorAll('.service').forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [isStatic])

  return (
    <section className="service-marquee" id="services" aria-label="Our services">
      <div className="service-marquee__inner">
        <div className="service-marquee__bar">
          <div ref={viewportRef} className="service-marquee__viewport">
            <div className="service-marquee__track" style={{ '--copies': COPIES }}>
              {Array.from({ length: COPIES }, (_, copy) => (
                <ul key={copy} className="service-marquee__list" aria-hidden={copy > 0 || undefined}>
                  {services.map(({ name, Icon }, index) => (
                    <li
                      key={name}
                      className={`service${index === activeIndex ? ' service--active' : ''}`}
                      data-index={index}
                      onPointerEnter={(event) => event.pointerType === 'mouse' && setHoveredIndex(index)}
                      onPointerLeave={() => setHoveredIndex(null)}
                    >
                      <span className="service__icon">
                        <Icon aria-hidden="true" />
                      </span>
                      {name}
                      <svg className="service__spark" viewBox="0 0 24 24" aria-hidden="true">
                        <path pathLength="1" d="M5 11 6.5 3" />
                        <path pathLength="1" d="M10.5 14 20 5" />
                        <path pathLength="1" d="M13 19.5 21.5 18" />
                      </svg>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
