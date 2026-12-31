import './AccentText.css'

export default function AccentText({ children }) {
  return (
    <em className="accent">
      {children}
      <svg viewBox="0 0 172 10" preserveAspectRatio="none" aria-hidden="true">
        <path d="M2 8C50 1 115 1 170 5" />
      </svg>
    </em>
  )
}
