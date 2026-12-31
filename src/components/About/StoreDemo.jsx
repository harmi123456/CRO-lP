import { goals } from './goals.js'

export default function StoreDemo({ activeIndex }) {
  const { id, area, callout } = goals[activeIndex]
  const areaStyle = {
    '--area-x': `${area.x}%`,
    '--area-y': `${area.y}%`,
    '--area-width': `${area.width}%`,
    '--area-height': `${area.height}%`,
    '--area-center': `${area.y + area.height / 2}%`,
  }

  return (
    <div className="store-demo">
      <div className="store-demo__group" style={areaStyle}>
        <div className="store-demo__phone">
          <div className="store-demo__screen">
            {goals.map(({ id: goalId, screen, alt }, index) => (
              <img
                key={goalId}
                className={`store-demo__image${index === activeIndex ? ' store-demo__image--active' : ''}`}
                src={screen}
                alt={index === activeIndex ? alt : ''}
                width="480"
                height="1027"
                loading="lazy"
              />
            ))}
            <span className="store-demo__spotlight" aria-hidden="true" />
          </div>
        </div>
        <div className="store-demo__callout">
          <p key={id}>{callout}</p>
        </div>
      </div>
    </div>
  )
}
