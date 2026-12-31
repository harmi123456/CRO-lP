export default function ComparisonScene({ label, variant, screens, isVisible }) {
  return (
    <div className={`scene scene--${variant}`}>
      <p className="scene__label">{label}</p>
      {screens.map(({ src, alt }) => (
        <div key={src} className="scene__phone">
          <img src={src} alt={alt} width="480" height="1027" loading={isVisible ? 'eager' : 'lazy'} draggable="false" />
        </div>
      ))}
    </div>
  )
}
