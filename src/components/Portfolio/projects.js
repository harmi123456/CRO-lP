const createScreens = (id, name) => [
  { src: `/portfolio/${id}-home.webp`, label: 'Home', alt: `${name} store home page` },
  { src: `/portfolio/${id}-shop.webp`, label: 'Shop', alt: `${name} product listing page` },
  { src: `/portfolio/${id}-product.webp`, label: 'Product', alt: `${name} product page` },
]

export const projects = [
  {
    id: 'zolvira',
    name: 'Zolvira',
    tags: ['Homepage', 'Multi-Category', 'Beauty'],
    description:
      'A mobile storefront for a botanical cosmetics brand. Built to feel calm and premium while guiding shoppers across every category.',
    stats: [
      { value: '5', label: 'Shoppable Product Categories' },
      { value: '3', label: 'Key Screens Designed' },
    ],
    highlight: 'Botanical Beauty',
    note: 'Category First',
    href: '#zolvira',
    theme: { accent: '#7d4238', highlight: '#fad9c7' },
    screens: createScreens('zolvira', 'Zolvira'),
  },
  {
    id: 'velora',
    name: 'Velora',
    tags: ['Homepage', 'Product Page', 'Skincare'],
    description:
      'A natural skincare store with a soft, editorial look. Clear benefits and quick add buttons keep the path to cart short.',
    stats: [
      { value: '4', label: 'Benefits Shown Before the Cart' },
      { value: '3', label: 'Key Screens Designed' },
    ],
    highlight: 'Natural Skincare',
    note: 'Quick Add',
    href: '#velora',
    theme: { accent: '#9c3542', highlight: '#fcdcd6' },
    screens: createScreens('velora', 'Velora'),
  },
  {
    id: 'levora',
    name: 'Lévora',
    tags: ['Homepage', 'Collection', 'Fashion'],
    description:
      'A refined handbag store led by its signature tote. Simple filters and color swatches help shoppers find their match faster.',
    stats: [
      { value: '4', label: 'Color Options Per Product' },
      { value: '3', label: 'Key Screens Designed' },
    ],
    highlight: 'Premium Leather',
    note: 'Color Swatches',
    href: '#levora',
    theme: { accent: '#4a0e14', highlight: '#e6ccb8' },
    screens: createScreens('levora', 'Lévora'),
  },
  {
    id: 'frostelle',
    name: 'Frostelle',
    tags: ['Onboarding', 'Multi-Category', 'F&B'],
    description:
      'A playful ice cream store with bold flavor photography. Built to make browsing fun and ordering effortless on mobile.',
    stats: [
      { value: '4', label: 'Quick Browse Categories' },
      { value: '3', label: 'Key Screens Designed' },
    ],
    highlight: 'Flavor-Led Design',
    note: 'Easy Ordering',
    href: '#frostelle',
    theme: { accent: '#551a56', highlight: '#edd2f4' },
    screens: createScreens('frostelle', 'Frostelle'),
  },
  {
    id: 'aura',
    name: 'Aura',
    tags: ['Homepage', 'Collection', 'Wellness'],
    description:
      'An apothecary-inspired serum brand with a moody launch story. Distinct shapes and quiet layouts let every product stand out.',
    stats: [
      { value: '2', label: 'Taps From Home to Product' },
      { value: '3', label: 'Key Screens Designed' },
    ],
    highlight: 'Launch Story',
    note: 'Ritual Led',
    href: '#aura',
    theme: { accent: '#8e3771', highlight: '#f6d5ea' },
    screens: createScreens('aura', 'Aura'),
  },
]
