import { useEffect, useState } from 'react'

const TOP_ZONE = 80
const MIN_DISTANCE = 8

// True while the page is being scrolled down, false when scrolling up or near the top.
export default function useHideOnScroll() {
  const [isHidden, setIsHidden] = useState(false)

  useEffect(() => {
    let lastY = window.scrollY

    const handleScroll = () => {
      // Clamped so the overscroll bounce on phones is not read as a change of direction.
      const maxY = document.documentElement.scrollHeight - window.innerHeight
      const y = Math.min(Math.max(window.scrollY, 0), maxY)

      if (y <= TOP_ZONE) {
        setIsHidden(false)
      } else if (Math.abs(y - lastY) < MIN_DISTANCE) {
        return
      } else {
        setIsHidden(y > lastY)
      }
      lastY = y
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return isHidden
}
