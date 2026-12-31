import { useEffect, useRef, useState } from 'react'
import useHideOnScroll from '../../hooks/useHideOnScroll.js'
import CtaButton from '../shared/CtaButton.jsx'
import Logo from '../shared/Logo.jsx'
import './Header.css'

// Each link scrolls to the section with the matching id.
const links = [
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Progress', href: '#progress' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'FAQ', href: '#faq' },
]
const CLOSE_SCROLL_DISTANCE = 24
const TAP_DISTANCE = 10

export default function Header() {
  const isHidden = useHideOnScroll()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const barRef = useRef(null)
  const toggleRef = useRef(null)
  const closeMenu = () => setIsMenuOpen(false)

  useEffect(() => {
    if (!isMenuOpen) return undefined
    const startY = window.scrollY

    const handleKeyDown = (event) => {
      if (event.key !== 'Escape') return
      setIsMenuOpen(false)
      toggleRef.current.focus()
    }
    // Only a tap outside closes the menu; a swipe would otherwise unlock the page and scroll it.
    let pressStart = null
    const handlePointerDown = (event) => {
      const isOutside = !barRef.current.contains(event.target)
      pressStart = isOutside ? { x: event.clientX, y: event.clientY } : null
    }
    const handlePointerUp = (event) => {
      if (!pressStart) return
      const distance = Math.hypot(event.clientX - pressStart.x, event.clientY - pressStart.y)
      pressStart = null
      if (distance < TAP_DISTANCE) setIsMenuOpen(false)
    }
    const handleScroll = () => {
      if (Math.abs(window.scrollY - startY) > CLOSE_SCROLL_DISTANCE) setIsMenuOpen(false)
    }

    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('pointerup', handlePointerUp)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('pointerup', handlePointerUp)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [isMenuOpen])

  return (
    <header className={`header ${isHidden && !isMenuOpen ? 'is-hidden' : ''} ${isMenuOpen ? 'is-open' : ''}`}>
      <div className="header__bar" ref={barRef}>
        <a className="header__logo" href="#top" aria-label="ShopiScouts, back to top" onClick={closeMenu}>
          <Logo />
        </a>

        <button
          type="button"
          className="header__toggle"
          aria-label="Menu"
          aria-expanded={isMenuOpen}
          aria-controls="header-menu"
          ref={toggleRef}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>

        <div className="header__menu" id="header-menu">
          <div className="header__menu-inner">
            <nav aria-label="Main">
              <ul className="header__links">
                {links.map(({ label, href }, index) => (
                  <li key={href} style={{ '--order': index }}>
                    <a href={href} onClick={closeMenu}>
                      <span>{label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <CtaButton className="header__cta" onClick={closeMenu} />
          </div>
        </div>
      </div>
    </header>
  )
}
