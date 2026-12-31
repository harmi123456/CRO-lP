import { columns } from './slides.js'

function SlideGroup({ slides, duplicate = false }) {
  return (
    <div className="showcase__group" aria-hidden={duplicate || undefined}>
      {slides.map(({ src, width, height, alt }) => (
        <img
          key={src}
          className="phone"
          src={src}
          width={width}
          height={height}
          alt={duplicate ? '' : alt}
        />
      ))}
    </div>
  )
}

// Each track holds two identical groups and moves by exactly one group,
// so the end of the animation lines up with its start.
export default function ShowcaseColumns() {
  return (
    <div className="showcase">
      {columns.map((slides, index) => (
        <div className="showcase__column" key={index}>
          <div className="showcase__track">
            <SlideGroup slides={slides} />
            <SlideGroup slides={slides} duplicate />
          </div>
        </div>
      ))}
    </div>
  )
}
