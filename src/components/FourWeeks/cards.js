import { weeks } from '../Roadmap/weeks.js'

const images = [
  { src: '/before-after/frostelle-before-home.webp', alt: 'Frostelle home page before the redesign' },
  { src: '/portfolio/frostelle-home.webp', alt: 'Frostelle store home page' },
  { src: '/portfolio/frostelle-shop.webp', alt: 'Frostelle product listing page' },
  { src: '/portfolio/frostelle-product.webp', alt: 'Frostelle product page' },
]

// The copy comes straight from the roadmap, so both sections always match.
export const cards = weeks.map((week, index) => ({
  ...week,
  label: `Week ${index + 1}`,
  lastDay: week.tasks.at(-1).to,
  image: images[index],
}))
