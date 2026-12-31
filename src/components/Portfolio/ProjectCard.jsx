import StarIcon from './StarIcon.jsx'

export default function ProjectCard({ project, number }) {
  const { name, tags, description, stats, href } = project

  return (
    <article className="project-card">
      <p className="project-card__eyebrow">
        <StarIcon />
        Case {number} — Featured Project
      </p>
      <h3 className="project-card__title">
        Case {Number(number)}. {name}
      </h3>
      <ul className="project-card__tags">
        {tags.map((tag) => (
          <li key={tag}>
            <svg viewBox="0 0 12 10" aria-hidden="true">
              <path d="m1 5.5 3.2 3L11 1" />
            </svg>
            {tag}
          </li>
        ))}
      </ul>
      <p className="project-card__description">{description}</p>
      <dl className="project-card__stats">
        {stats.map(({ value, label }) => (
          <div key={label} className="project-card__stat">
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <a className="project-card__link" href={href} aria-label={`View ${name} case study`}>
        View Case Study
        <svg viewBox="0 0 16 12" aria-hidden="true">
          <path d="M1 6h14M10 1l5 5-5 5" />
        </svg>
      </a>
    </article>
  )
}
