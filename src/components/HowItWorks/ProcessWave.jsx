// Curves pass behind the circles, which sit at the step positions set in HowItWorks.css.
export function HorizontalWave() {
  return (
    <svg className="process__wave process__wave--horizontal" viewBox="0 0 1500 320" aria-hidden="true">
      <defs>
        <radialGradient id="process-glow" cx="40" cy="170" r="150" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="var(--color-tint)" />
          <stop offset="1" stopColor="var(--color-tint)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path className="process__glow" fill="url(#process-glow)" d="M-108 320C-50 260-30 225 8 186 60 135 115 116 187.5 116V320Z" />
      <path
        className="process__line"
        d="M8 186C60 135 115 116 187.5 116 340 116 410 240 562.5 240S785 116 937.5 116 1160 240 1312.5 240C1390 240 1445 228 1494 187"
      />
      <path className="process__dot" d="M8 186h0M1494 187h0" />
    </svg>
  )
}

export function VerticalWave() {
  return (
    <svg
      className="process__wave process__wave--vertical"
      viewBox="0 0 100 136"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path className="process__line" d="M34.2 6C26 6 21 10 17 16" />
      <path className="process__line" d="M18 25C23 35 33 37 45 36 60 34.5 70 35 82 47" />
      <path className="process__line" d="M82 57C77 67 67 69 55 68 40 66.5 30 67 18 79" />
      <path className="process__line" d="M18 89C23 99 33 101 45 100 60 98.5 70 99 82 111" />
      <path className="process__line" d="M82 122C80 127 76 130 70.8 131" />
      <path className="process__dot" d="M34.2 6h0M70.8 131h0" />
    </svg>
  )
}
