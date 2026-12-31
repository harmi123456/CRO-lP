import './ArrowSwap.css'

// The arrow for round icon buttons. It plays the same swap as CtaButton whenever a parent sets --swap to 1.
export default function ArrowSwap({ path, reverse = false }) {
  return (
    <span className={`arrow-swap${reverse ? ' arrow-swap--reverse' : ''}`} aria-hidden="true">
      {['leave', 'enter'].map((role) => (
        <svg key={role} className={`arrow-swap__${role}`} viewBox="0 0 24 24">
          <path d={path} />
        </svg>
      ))}
    </span>
  )
}
