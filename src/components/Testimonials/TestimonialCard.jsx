import QuoteIcon from '../shared/QuoteIcon.jsx'

const STAR = 'm10 1.6 2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L1.6 7.7l5.8-.8Z'

export default function TestimonialCard({ name, quote, logo, logoAlt, hidden }) {
  return (
    <figure className="testimonial" aria-hidden={hidden || undefined}>
      <div className="testimonial__top">
        <div className="testimonial__stars" role="img" aria-label="5 out of 5 stars">
          {[1, 2, 3, 4, 5].map((star) => (
            <svg key={star} viewBox="0 0 20 20" aria-hidden="true">
              <path d={STAR} />
            </svg>
          ))}
        </div>
        <QuoteIcon className="testimonial__mark" />
      </div>
      <blockquote>“{quote}”</blockquote>
      <figcaption>
        <span>{name}</span>
        <img src={logo} alt={logoAlt} width="466" height="514" draggable="false" />
      </figcaption>
    </figure>
  )
}
