export const benefits = [
  {
    label: 'Find\nConversion Gaps',
    icon: <path className="is-solid" d="M3 14.5h4V21H3ZM10 9h4v12h-4ZM17 3.5h4V21h-4Z" />,
  },
  {
    label: 'Get Quick,\nActionable Fixes',
    icon: <path className="is-solid" d="M14.2 2.5 4.6 13.4h6L9 21.5l10.4-11.6h-6.1Z" />,
  },
  {
    label: 'Grow\nRevenue',
    icon: <path d="m12 3 9 4.5-9 4.5-9-4.5ZM3 12l9 4.5 9-4.5M3 16.5 12 21l9-4.5" />,
  },
]

export const fields = [
  {
    name: 'name',
    label: 'Your Name',
    placeholder: 'Enter your full name',
    autoComplete: 'name',
    required: true,
    icon: <path d="M12 11.5a4.2 4.2 0 1 0 0-8.4 4.2 4.2 0 0 0 0 8.4ZM4 21c0-3.6 2.8-6 8-6s8 2.4 8 6" />,
  },
  {
    name: 'email',
    type: 'email',
    label: 'Your Email',
    placeholder: 'Enter your e-mail',
    autoComplete: 'email',
    required: true,
    icon: <path d="M5 4.5h14a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-11a2 2 0 0 1 2-2ZM7 9l5 4 5-4" />,
  },
  {
    name: 'phone',
    type: 'tel',
    label: 'Contact Number',
    placeholder: 'Enter your phone number',
    autoComplete: 'tel',
    icon: (
      <>
        <path
          className="is-solid"
          d="M4.4 3.6 7.6 3l2.2 5-2.1 1.8a13 13 0 0 0 6.4 6.4l1.8-2.1 5 2.2-.6 3.2c-.2.9-.9 1.5-1.8 1.5A15.6 15.6 0 0 1 3 5.4c0-.9.6-1.6 1.4-1.8Z"
        />
        <path d="M14.5 4H20v5.5" opacity="0.4" />
      </>
    ),
  },
  {
    name: 'storeUrl',
    label: 'Your Store URL',
    placeholder: 'e.g. yourstore.com',
    autoComplete: 'url',
    inputMode: 'url',
    // Accepts a bare domain, which type="url" would reject.
    pattern: '\\s*(https?://)?[\\w\\-]+(\\.[\\w\\-]+)+(/\\S*)?\\s*',
    title: 'Enter your store address, for example yourstore.com',
    required: true,
    icon: (
      <path d="M10 13.8a4.6 4.6 0 0 0 6.9.5l2.8-2.8A4.6 4.6 0 0 0 13.2 5l-1.6 1.6M14 10.2a4.6 4.6 0 0 0-6.9-.5l-2.8 2.8a4.6 4.6 0 0 0 6.5 6.5l1.6-1.6" />
    ),
  },
  {
    name: 'message',
    multiline: true,
    label: 'More About The Project',
    placeholder: 'Tell us about your project, timeline, and goals',
    icon: <path d="M7 3.5h10a4 4 0 0 1 4 4v6a4 4 0 0 1-4 4h-5L7.5 21v-3.5H7a4 4 0 0 1-4-4v-6a4 4 0 0 1 4-4ZM8 8.7h8M8 12.5h6" />,
  },
]
