import useInView from '../../hooks/useInView.js'

const DAYS_PER_WEEK = 7

export default function WeekStep({ week, index, isActive, isReached, isPassed, onSelect, onClear }) {
  const [stepRef, inView] = useInView(0.25)
  const { id, title, icon, tasks, milestone } = week
  const label = `Week ${String(index + 1).padStart(2, '0')}`
  const firstDay = index * DAYS_PER_WEEK + 1
  const className = [
    'week',
    `week--${id}`,
    inView && 'week--visible',
    isActive && 'week--active',
    isReached && 'week--reached',
    isPassed && 'week--passed',
  ]
    .filter(Boolean)
    .join(' ')

  const handlePointer = (callback) => (event) => {
    if (event.pointerType === 'mouse') callback()
  }

  return (
    <li
      ref={stepRef}
      className={className}
      style={{ '--index': index }}
      onClick={onSelect}
      onPointerEnter={handlePointer(onSelect)}
      onPointerLeave={handlePointer(onClear)}
    >
      <button
        className="week__milestone"
        type="button"
        aria-label={`Highlight ${label}: ${title}`}
        aria-pressed={isActive}
        onFocus={onSelect}
        onBlur={onClear}
      >
        {index + 1}
      </button>

      <article className="week__card">
        <div className="week__band">
          <p className="week__label">{label}</p>
          <svg className="week__icon" viewBox="0 0 24 24" aria-hidden="true">
            <path d={icon} />
          </svg>
        </div>

        <div className="week__body">
          <h3 className="week__title">{title}</h3>
          <ul className="week__tasks">
            {tasks.map(({ from, to, title: taskTitle, description }) => (
              <li key={from}>
                <p className="week__days">
                  Days {from}–{to}
                </p>
                <h4 className="week__task-title">{taskTitle}</h4>
                <p className="week__task-description">{description}</p>
              </li>
            ))}
          </ul>
        </div>

        <footer className="week__footer">
          <div className="week__progress" aria-hidden="true">
            {Array.from({ length: DAYS_PER_WEEK }, (_, day) => (
              <span key={day} style={{ '--day': day }} />
            ))}
          </div>
          <p>
            <strong>Day {firstDay + DAYS_PER_WEEK - 1}</strong> {milestone}
          </p>
        </footer>
      </article>
    </li>
  )
}
