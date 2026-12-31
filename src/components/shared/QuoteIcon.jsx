// Opening quote marks by default; rotate 180deg in CSS for closing marks.
export const QUOTE_PATH =
  'M10.6 5C5.8 6.3 2.6 9.8 2.6 14.6a4.1 4.1 0 1 0 4.5-4.1c.2-1.7 1.6-3 3.9-3.9ZM21.6 5c-4.8 1.3-8 4.8-8 9.6a4.1 4.1 0 1 0 4.5-4.1c.2-1.7 1.6-3 3.9-3.9Z'

export default function QuoteIcon({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d={QUOTE_PATH} />
    </svg>
  )
}
