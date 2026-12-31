import './Footer.css'

// Paste each profile address into `url`; an icon without one is shown but does not link anywhere.
const socials = [
  {
    name: 'Facebook',
    url: '',
    icon: <path d="M14 22v-8.2h2.9l.5-3.6H14V8c0-1.1.4-1.8 1.9-1.8h1.7V3a20 20 0 0 0-2.6-.1c-2.8 0-4.6 1.7-4.6 4.7v2.6H7.3v3.6h3.1V22Z" />,
  },
  {
    name: 'Instagram',
    url: '',
    icon: (
      <>
        <g fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4.1" />
        </g>
        <circle cx="17" cy="7" r="1.2" />
      </>
    ),
  },
  {
    name: 'LinkedIn',
    url: '',
    icon: (
      <>
        <circle cx="5" cy="4.9" r="2.2" />
        <path d="M3.1 8.9h3.8V21H3.1ZM9.3 8.9h3.6v1.7c.6-1.1 1.9-2 3.8-2 3.7 0 4.5 2.3 4.5 5.6V21h-3.8v-6c0-1.5 0-3.2-2-3.2s-2.3 1.5-2.3 3.1V21H9.3Z" />
      </>
    ),
  },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <p>Copyright © {new Date().getFullYear()} ShopiScouts – All rights reserved.</p>
        <ul className="footer__socials">
          {socials.map(({ name, url, icon }) => (
            <li key={name}>
              <a href={url || undefined} target="_blank" rel="noopener noreferrer" aria-label={name}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  {icon}
                </svg>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
