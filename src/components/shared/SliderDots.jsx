import './SliderDots.css'

export default function SliderDots({ labels, active, onSelect }) {
  return (
    <div className="slider-dots">
      {labels.map((label, index) => (
        <button
          key={label}
          type="button"
          className="slider-dots__dot"
          aria-label={label}
          aria-current={index === active || undefined}
          onClick={() => onSelect(index)}
        />
      ))}
    </div>
  )
}
