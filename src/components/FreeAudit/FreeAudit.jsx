import useInView from '../../hooks/useInView.js'
import AccentText from '../shared/AccentText.jsx'
import SectionBadge from '../shared/SectionBadge.jsx'
import AuditForm from './AuditForm.jsx'
import { benefits } from './content.jsx'
import './FreeAudit.css'

export default function FreeAudit() {
  const [contentRef, isContentVisible] = useInView(0.25)
  const [cardRef, isCardVisible] = useInView(0.15)

  return (
    <section className="audit" id="free-audit" aria-labelledby="audit-title">
      <div className="audit__inner">
        <div className={`audit__content ${isContentVisible ? 'is-visible' : ''}`} ref={contentRef}>
          <svg className="audit__arcs audit__arcs--left" viewBox="0 0 340 122" aria-hidden="true">
            <circle cx="85" cy="449" r="327" pathLength="1" />
            <circle className="audit__arc-inner" cx="50" cy="361" r="270" pathLength="1" />
          </svg>
          <svg className="audit__arcs audit__arcs--right" viewBox="0 0 290 160" aria-hidden="true">
            <path d="M-24 295A250 250 0 0 1 290 53.3" pathLength="1" />
            <path className="audit__arc-inner" d="M-16 296A200 200 0 0 1 290 126.4" pathLength="1" />
          </svg>

          <SectionBadge>Free audit</SectionBadge>
          <h2 className="audit__title" id="audit-title">
            Get a Free CRO Audit
            <br />
            for <AccentText>Your Store</AccentText>
          </h2>
          <p className="audit__description">
            A quick, expert review of your store with actionable insights to increase conversions and revenue.
          </p>
          <ul className="audit__benefits">
            {benefits.map(({ label, icon }, index) => (
              <li key={label} style={{ '--order': index }}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  {icon}
                </svg>
                {label}
              </li>
            ))}
          </ul>
        </div>

        <div className={`audit__card-wrap ${isCardVisible ? 'is-visible' : ''}`} ref={cardRef}>
          <div className="audit__card">
            <AuditForm />
          </div>
        </div>
      </div>
    </section>
  )
}
