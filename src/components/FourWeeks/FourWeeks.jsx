import { useState } from 'react'
import useInView from '../../hooks/useInView.js'
import useMediaQuery from '../../hooks/useMediaQuery.js'
import AccentText from '../shared/AccentText.jsx'
import { cards } from './cards.js'
import WeekCard from './WeekCard.jsx'
import './FourWeeks.css'

export default function FourWeeks() {
  const [openIndex, setOpenIndex] = useState(null)
  const [sectionRef, inView] = useInView()
  const opensOnHover = useMediaQuery('(min-width: 1200px) and (hover: hover)')
  const isMobile = useMediaQuery('(max-width: 639px)')
  // Every card starts closed on mobile; wider screens always keep one open.
  const activeIndex = openIndex ?? (isMobile ? null : 0)

  return (
    <section
      ref={sectionRef}
      className={`four-weeks${inView ? ' four-weeks--visible' : ''}`}
      id="progress"
      aria-labelledby="four-weeks-title"
    >
      <div className="four-weeks__inner">
        <header className="four-weeks__header">
          <p className="four-weeks__label">
            <svg viewBox="0 0 18 14" aria-hidden="true">
              <path d="M2 12v-1M6.67 12V8.5M11.33 12V5.5M16 12V2" />
            </svg>
            4-Week Roadmap
          </p>
          <h2 className="four-weeks__title" id="four-weeks-title">
            <span>Week 1</span>{' '}
            <span className="four-weeks__path">
              <span>to</span>
            </span>{' '}
            <AccentText>Week 4</AccentText>
          </h2>
        </header>

        <ol className="four-weeks__cards">
          {cards.map((card, index) => (
            <WeekCard
              key={card.id}
              card={card}
              isOpen={index === activeIndex}
              opensOnHover={opensOnHover}
              onOpen={() => setOpenIndex(isMobile && index === activeIndex ? null : index)}
            />
          ))}
        </ol>
      </div>
    </section>
  )
}
