import { useCallback, useEffect, useRef, useState } from 'react'

const STEP_VIEWPORT_RATIO = 0.6
const STEP_ENTRY_RATIO = 0.2
const EDGE_GAP = 12
const SCROLL_END_DELAY = 150

const clamp = (value, min, max) => Math.min(Math.max(value, min), max)

export default function useStickySteps(sectionRef, count) {
  const stageRef = useRef(null)
  const listRef = useRef(null)
  const metricsRef = useRef({ top: 0, step: 1 })
  const targetRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const section = sectionRef.current
    const stage = stageRef.current
    const list = listRef.current
    let frame = 0
    let scrollEndTimer = 0

    const update = () => {
      frame = 0
      const { top, step } = metricsRef.current
      const position = clamp((top - section.getBoundingClientRect().top) / step, 0, count)
      const index = Math.min(Math.floor(position), count - 1)
      list.style.setProperty('--step-progress', position - index)
      if (targetRef.current !== null && targetRef.current !== index) return
      setActiveIndex(index)
    }

    const measure = () => {
      const viewport = window.innerHeight
      const overflow = stage.offsetHeight - viewport
      const listTop = list.getBoundingClientRect().top - stage.firstElementChild.getBoundingClientRect().top
      const headerHeight = list.querySelector('button').offsetHeight
      const getOffset = (index) =>
        overflow > 0 ? clamp(listTop + index * headerHeight - EDGE_GAP, 0, overflow) : overflow / 2
      const top = -getOffset(0)
      const step = viewport * STEP_VIEWPORT_RATIO

      metricsRef.current = { top, step }
      section.style.setProperty('--sticky-top', `${top}px`)
      section.style.setProperty('--sticky-travel', `${step * count + Math.max(top, 0)}px`)
      section.style.setProperty('--sticky-shift', `${(getOffset(count - 1) + top) / (count - 1)}px`)
      update()
    }

    const handleScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
      clearTimeout(scrollEndTimer)
      scrollEndTimer = setTimeout(() => {
        targetRef.current = null
        update()
      }, SCROLL_END_DELAY)
    }

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(stage)
    window.addEventListener('resize', measure)
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
      window.removeEventListener('scroll', handleScroll)
      cancelAnimationFrame(frame)
      clearTimeout(scrollEndTimer)
    }
  }, [sectionRef, count])

  const goToStep = useCallback(
    (index) => {
      const { top, step } = metricsRef.current
      const sectionTop = sectionRef.current.getBoundingClientRect().top + window.scrollY
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

      targetRef.current = index
      setActiveIndex(index)
      window.scrollTo({
        top: sectionTop - top + step * (index + STEP_ENTRY_RATIO),
        behavior: reducedMotion ? 'auto' : 'smooth',
      })
    },
    [sectionRef],
  )

  return { stageRef, listRef, activeIndex, goToStep }
}
