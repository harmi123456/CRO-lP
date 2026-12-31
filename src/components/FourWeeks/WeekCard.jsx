import ArrowSwap from '../shared/ArrowSwap.jsx'

export default function WeekCard({ card, isOpen, opensOnHover, onOpen }) {
  const { id, label, title, tasks, milestone, lastDay, image } = card
  const detailsId = `four-weeks-${id}`

  return (
    <li
      className={`week-card${isOpen ? ' week-card--open' : ''}`}
      onPointerEnter={opensOnHover ? onOpen : undefined}
    >
      {/* Covers the card, so a click anywhere except the arrow link opens it. */}
      <button
        className="week-card__toggle"
        type="button"
        aria-label={`Show ${label}: ${title}`}
        aria-expanded={isOpen}
        aria-controls={detailsId}
        onClick={onOpen}
      />

      <div className="week-card__copy">
        <p className="week-card__label">{label}</p>
        <h3 className="week-card__title">{title}</h3>

        <div className="week-card__details" id={detailsId}>
          <ul className="week-card__tasks">
            {tasks.map((task) => (
              <li key={task.from}>
                <p className="week-card__days">
                  Days {task.from}–{task.to}
                </p>
                <h4 className="week-card__task-title">{task.title}</h4>
                <p className="week-card__task-description">{task.description}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="week-card__footer">
          <p className="week-card__milestone">
            <strong>Day {lastDay}</strong> {milestone}
          </p>
          <a className="week-card__link" href="#free-audit" aria-label="Get a Free Audit">
            <ArrowSwap path="M5 12h14M13 6l6 6-6 6" />
          </a>
        </div>
      </div>

      <div className="week-card__media">
        <div className="week-card__phone">
          <img src={image.src} alt={image.alt} width="480" height="1027" loading="lazy" />
        </div>
      </div>
    </li>
  )
}
