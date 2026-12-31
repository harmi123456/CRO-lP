import './CtaButton.css'

// Renders a link by default, or a real button when a `type` is given.
export default function CtaButton({ children = 'Get a Free Store Audit', className = '', type, ...props }) {
  const Tag = type ? 'button' : 'a'
  const target = type ? { type } : { href: '#free-audit' }

  return (
    <Tag className={`cta ${className}`} {...target} {...props}>
      {children}
      <svg viewBox="0 0 24 18" aria-hidden="true">
        <path d="M1 9h22M15 1.5 23 9l-8 7.5" />
      </svg>
    </Tag>
  )
}
