import useMediaQuery from '../../hooks/useMediaQuery.js'
import Logo from './Logo.jsx'
import ShowcaseCarousel from './ShowcaseCarousel.jsx'
import ShowcaseColumns from './ShowcaseColumns.jsx'
import './Hero.css'

export default function Hero() {
  // Only the visible showcase is mounted, so phones never download the desktop images.
  const isStacked = useMediaQuery('(max-width: 1023px)')

  return (
    <section className="hero" aria-labelledby="hero-title">
      <svg className="hero__blob hero__blob--left" viewBox="0 0 360 170" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 0c95 30 75 125 150 133 65 7 120-33 210 37H0Z" />
      </svg>
      <svg className="hero__blob hero__blob--right" viewBox="0 0 232 57" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 57C60 10 140-12 232 6v51Z" />
      </svg>

      <div className="hero__inner">
        <div className="hero__content">
          <Logo />
          <p className="hero__badge">Shopify Development &amp; CRO</p>
          <h1 className="hero__title" id="hero-title">
            Built to Convert.
            <br />
            Designed to Grow.
            <br />
            Made for{' '}
            <em className="hero__accent">
              Shopify.
              <svg viewBox="0 0 172 10" preserveAspectRatio="none" aria-hidden="true">
                <path d="M2 8C50 1 115 1 170 5" />
              </svg>
            </em>
          </h1>
          <p className="hero__description">
            High-performing Shopify experiences that turn more visitors into customers.
          </p>
          <a className="hero__cta" href="#book-a-call">
            Book a Strategy Call
            <svg viewBox="0 0 24 18" aria-hidden="true">
              <path d="M1 9h22M15 1.5 23 9l-8 7.5" />
            </svg>
          </a>
        </div>

        {isStacked ? <ShowcaseCarousel /> : <ShowcaseColumns />}
      </div>
    </section>
  )
}
