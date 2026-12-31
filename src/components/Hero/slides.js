const slides = {
  adventureHome: { src: '/hero/adventure-home.webp', width: 480, height: 919, alt: 'Expedition Co. store home page' },
  adventureExplore: { src: '/hero/adventure-explore.webp', width: 458, height: 888, alt: 'Expedition Co. trip listing page' },
  adventureTrek: { src: '/hero/adventure-trek.webp', width: 460, height: 888, alt: 'Expedition Co. trek detail page' },
  proteinHome: { src: '/hero/protein-home.webp', width: 405, height: 939, alt: 'Protein brand store home page' },
  proteinShop: { src: '/hero/protein-shop.webp', width: 443, height: 965, alt: 'Protein brand product listing page' },
  proteinQuality: { src: '/hero/protein-quality.webp', width: 443, height: 965, alt: 'Protein brand quality and sourcing page' },
  solarHome: { src: '/hero/solar-home.webp', width: 416, height: 903, alt: 'Solar company store home page' },
  solarProduct: { src: '/hero/solar-product.webp', width: 414, height: 903, alt: 'Solar panel product page' },
  solarMonitoring: { src: '/hero/solar-monitoring.webp', width: 415, height: 903, alt: 'Solar energy monitoring page' },
  sweetsHome: { src: '/hero/sweets-home.webp', width: 480, height: 959, alt: 'Confectionery store home page' },
  sweetsProduct: { src: '/hero/sweets-product.webp', width: 454, height: 885, alt: 'Chocolate truffle product page' },
  sweetsCart: { src: '/hero/sweets-cart.webp', width: 459, height: 885, alt: 'Confectionery store cart' },
}

export const columns = [
  [slides.proteinHome, slides.adventureExplore, slides.solarProduct, slides.sweetsCart],
  [slides.sweetsHome, slides.solarMonitoring, slides.proteinShop, slides.adventureTrek],
  [slides.solarHome, slides.adventureHome, slides.sweetsProduct, slides.proteinQuality],
]

export const carouselSlides = [slides.adventureHome, slides.sweetsHome, slides.proteinHome]
