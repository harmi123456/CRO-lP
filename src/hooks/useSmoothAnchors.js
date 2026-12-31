import { useEffect } from 'react'

const MIN_DURATION = 500
const MAX_DURATION = 1100
// A late frame counts as this much time at most, so a busy page slows the scroll, never skips it.
const MAX_FRAME_TIME = 34

const ease = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2)

// Scrolls in-page links with one steady ease. The target is measured on every frame, so
// content that changes height on the way never causes a jump at the end.
export default function useSmoothAnchors() {
  useEffect(() => {
    let frame = 0
    const stop = () => {
      cancelAnimationFrame(frame)
      frame = 0
    }

    const scrollToTarget = (target) => {
      stop()
      const root = document.documentElement
      const offset = parseFloat(getComputedStyle(root).scrollPaddingTop) || 0
      const getEnd = () => {
        const top = target ? target.getBoundingClientRect().top + window.scrollY - offset : 0
        return Math.min(Math.max(top, 0), root.scrollHeight - window.innerHeight)
      }
      const start = window.scrollY
      const distance = Math.abs(getEnd() - start)
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      const duration = reducedMotion ? 0 : Math.min(MIN_DURATION + distance * 0.12, MAX_DURATION)
      let elapsed = 0
      let lastTime = null

      const step = (now) => {
        elapsed += lastTime === null ? 0 : Math.min(now - lastTime, MAX_FRAME_TIME)
        lastTime = now
        const progress = duration ? Math.min(elapsed / duration, 1) : 1
        window.scrollTo({ top: start + (getEnd() - start) * ease(progress), behavior: 'instant' })
        if (progress < 1) {
          frame = requestAnimationFrame(step)
          return
        }
        frame = 0
        // Keyboard and screen reader users continue from the section, as with a native jump.
        if (target) {
          if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1')
          target.focus({ preventScroll: true })
        }
      }
      frame = requestAnimationFrame(step)
    }

    const handleClick = (event) => {
      if (event.defaultPrevented || event.button !== 0) return
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const href = event.target.closest?.('a[href^="#"]')?.getAttribute('href')
      if (!href || href === '#') return
      const target = document.getElementById(href.slice(1))
      if (!target && href !== '#top') return
      event.preventDefault()
      if (window.location.hash !== href) window.history.pushState(null, '', href)
      scrollToTarget(target)
    }

    // The visitor always wins: any scroll input of their own ends the animation.
    document.addEventListener('click', handleClick)
    window.addEventListener('wheel', stop, { passive: true })
    window.addEventListener('touchstart', stop, { passive: true })
    window.addEventListener('keydown', stop)
    return () => {
      stop()
      document.removeEventListener('click', handleClick)
      window.removeEventListener('wheel', stop)
      window.removeEventListener('touchstart', stop)
      window.removeEventListener('keydown', stop)
    }
  }, [])
}
