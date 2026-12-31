import { projects } from '../Portfolio/projects.js'

const COMPARED_PROJECTS = ['frostelle', 'levora', 'zolvira']

const createBeforeScreens = (id, name) => [
  { src: `/before-after/${id}-before-home.webp`, alt: `${name} home page before the redesign` },
  { src: `/before-after/${id}-before-shop.webp`, alt: `${name} product listing page before the redesign` },
  { src: `/before-after/${id}-before-product.webp`, alt: `${name} product page before the redesign` },
]

export const comparisons = COMPARED_PROJECTS.map((projectId) => {
  const { id, name, theme, screens } = projects.find((project) => project.id === projectId)
  return { id, name, accent: theme.accent, before: createBeforeScreens(id, name), after: screens }
})

export const improvements = [
  {
    title: 'Store design',
    before: 'A dated look with no clear focus',
    after: 'One clear message on a polished first screen',
  },
  {
    title: 'User experience',
    before: 'Crowded pages that are hard to browse',
    after: 'Products that are easy to browse at a glance',
  },
  {
    title: 'Conversion potential',
    before: 'A buy button lost below long text',
    after: 'Price and buy button in easy reach',
  },
]
