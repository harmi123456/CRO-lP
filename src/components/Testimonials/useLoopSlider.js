import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import useMediaQuery from '../../hooks/useMediaQuery.js'

const AUTOPLAY_DELAY = 4500

// Drives a track holding three identical sets of `count` slides. It rests on the middle set
// and, after sliding onto an outer set, jumps back to the matching slide without animating.
export default function useLoopSlider(count, isPlaying) {
  const trackRef = useRef(null)
  const isMoving = useRef(false)
  const [{ index, animate }, setState] = useState({ index: count, animate: false })
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
  const active = index % count

  const moveBy = (step) => {
    if (step === 0 || isMoving.current) return
    if (reducedMotion) {
      setState({ index: count + ((active + step + count) % count), animate: false })
      return
    }
    isMoving.current = true
    setState({ index: index + step, animate: true })
  }

  const handleTransitionEnd = (event) => {
    if (event.target !== trackRef.current) return
    isMoving.current = false
    setState({ index: count + active, animate: false })
  }

  // Commits the silent jump before another slide can start.
  useLayoutEffect(() => {
    if (!animate) trackRef.current.getBoundingClientRect()
  }, [index, animate])

  const latestMoveBy = useRef(moveBy)
  useEffect(() => {
    latestMoveBy.current = moveBy
  })

  // Restarts whenever the slide changes, so a manual move always gets its full time on screen.
  useEffect(() => {
    if (!isPlaying || reducedMotion) return undefined
    const timer = setInterval(() => latestMoveBy.current(1), AUTOPLAY_DELAY)
    return () => clearInterval(timer)
  }, [isPlaying, reducedMotion, active])

  return { trackRef, index, active, animate, moveBy, handleTransitionEnd }
}
