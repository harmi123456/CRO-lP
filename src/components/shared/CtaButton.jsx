import './CtaButton.css'

function Arrow({ className }) {
  return (
    <svg className={`cta__arrow ${className}`} viewBox="0 0 24 18" aria-hidden="true">
      <path d="M1 9h22M15 1.5 23 9l-8 7.5" />
    </svg>
  )
}

// Renders a link by default, or a real button when a `type` is given.
// The "link" variant keeps the motion but drops the filled pill.
export default function CtaButton({ children = 'Get a Free Audit', className = '', variant, type, ...props }) {
  const Tag = type ? 'button' : 'a'
  const target = type ? { type } : { href: '#free-audit' }

  return (
    <Tag className={`cta ${variant ? `cta--${variant}` : ''} ${className}`} {...target} {...props}>
      <span className="cta__inner">
        <Arrow className="cta__arrow--enter" />
        <span className="cta__label">{children}</span>
        <Arrow className="cta__arrow--leave" />
      </span>
    </Tag>
  )
}
