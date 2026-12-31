export const weeks = [
  {
    id: 'audit',
    title: 'CRO Audit & Copywriting',
    icon: 'M10.5 17a6.5 6.5 0 1 0 0-13 6.5 6.5 0 0 0 0 13ZM15.3 15.3 20.5 20.5M8 10.5h5M10.5 8v5',
    tasks: [
      { from: 1, to: 3, title: 'Research and data audit', description: 'We find where shoppers drop off and why.' },
      { from: 4, to: 7, title: 'Conversion copy and wireframe', description: 'Clear, persuasive copy placed in a simple page plan.' },
    ],
    milestone: 'Copy and wireframe approved',
  },
  {
    id: 'design',
    title: 'High-Fidelity Design',
    icon: 'M4 5.5h16v13H4zM4 9.5h16M9.5 9.5v9M13 13h4M13 15.5h2.5',
    tasks: [
      { from: 8, to: 12, title: 'Custom page design', description: 'A layout made for your brand and your products.' },
      { from: 13, to: 14, title: 'Clickable prototype', description: 'You try the page on your phone and share feedback.' },
    ],
    milestone: 'Design signed off',
  },
  {
    id: 'development',
    title: 'Development & QA',
    icon: 'm8.5 8-4.5 4 4.5 4M15.5 8l4.5 4-4.5 4M13.5 5.5l-3 13',
    tasks: [
      { from: 15, to: 19, title: 'Shopify build', description: 'Fast, clean code that works on every screen size.' },
      { from: 20, to: 21, title: 'Speed and device checks', description: 'Tested across browsers, phones and tablets.' },
    ],
    milestone: 'Page ready to launch',
  },
  {
    id: 'launch',
    title: 'Launch & Testing',
    icon: 'M12 15.5 8.5 12C9.5 7.5 13 4 19.5 4.5 20 11 16.5 14.5 12 15.5ZM8.5 12H5l2-3.5h3M12 15.5V19l3.5-2v-3M5 19l2.5-2.5',
    tasks: [
      { from: 22, to: 25, title: 'Go live', description: 'We publish the page and check search basics.' },
      { from: 26, to: 28, title: 'A/B test and handover', description: 'Tracking, the first test and simple guides for your team.' },
    ],
    milestone: 'Live and testing',
  },
]

export const assurances = ['28-day plan', 'You approve every milestone', 'Checked on every device']
