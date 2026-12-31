import useMediaQuery from '../../hooks/useMediaQuery.js'
import AccentText from '../shared/AccentText.jsx'
import CtaButton from '../shared/CtaButton.jsx'
import SectionBadge from '../shared/SectionBadge.jsx'
import ShowcaseCarousel from './ShowcaseCarousel.jsx'
import ShowcaseColumns from './ShowcaseColumns.jsx'
import './Hero.css'

const CORNER_PATH = 'M0 0c95 30 75 125 150 133 65 7 120-33 210 37H0Z'

export default function Hero() {
  // Only the visible showcase is mounted, so phones never download the desktop images.
  const isStacked = useMediaQuery('(max-width: 1023px)')

  return (
    <section className="hero" aria-labelledby="hero-title">
      <svg className="hero__blob hero__blob--left" viewBox="0 0 360 170" preserveAspectRatio="none" aria-hidden="true">
        <path d={CORNER_PATH} />
      </svg>
      <svg className="hero__blob hero__blob--top" viewBox="0 0 360 170" preserveAspectRatio="none" aria-hidden="true">
        <path d={CORNER_PATH} />
      </svg>
      <svg className="hero__blob hero__blob--right" viewBox="0 0 232 57" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 57C60 10 140-12 232 6v51Z" />
      </svg>

      <div className="hero__inner">
        <div className="hero__content">
          <SectionBadge>Shopify Development &amp; CRO</SectionBadge>
          <h1 className="hero__title" id="hero-title">
            Built to Convert.
            <br />
            Designed to Grow.
            <br />
            Made for{' '}
            <AccentText>Shopify.</AccentText>
          </h1>
          <p className="hero__description">
            High-performing Shopify experiences that turn more visitors into customers.
          </p>
          <CtaButton className="hero__cta" />
        </div>

        {isStacked ? <ShowcaseCarousel /> : <ShowcaseColumns />}
      </div>
    </section>
  )
}
