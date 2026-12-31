import './CornerShape.css'

// position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'
export default function CornerShape({ position }) {
  return (
    <svg
      className={`corner-shape corner-shape--${position}`}
      viewBox="0 0 360 170"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d="M0 0c95 30 75 125 150 133 65 7 120-33 210 37H0Z" />
    </svg>
  )
}
