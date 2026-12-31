import './SectionBadge.css'

const BOLT_PATH = 'M12.6 1 1.6 13.6h6.6L6.4 23l12-13.4h-7Z'

export default function SectionBadge({ children, iconPath = BOLT_PATH }) {
  return (
    <p className="section-badge">
      <svg viewBox={iconPath === BOLT_PATH ? '0 0 20 24' : '0 0 24 24'} aria-hidden="true">
        <path d={iconPath} />
      </svg>
      {children}
    </p>
  )
}
