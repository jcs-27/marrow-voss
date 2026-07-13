import React, { useEffect, useState, useRef } from 'react'
import { useLocation, useOutlet } from 'react-router-dom'

/*
 * Lightweight page-transition handler — no animation library.
 * On route change, the outgoing view fades/lifts out for 180ms, then the
 * incoming view fades/settles in for 220ms. Respects prefers-reduced-motion
 * via the CSS rule in tokens.css, which collapses all durations to ~0.
 */
export default function RouteTransition() {
  const location = useLocation()
  const outlet = useOutlet()
  const [displayed, setDisplayed] = useState({ location, outlet })
  const [phase, setPhase] = useState('in') // 'in' | 'out'
  const timeoutRef = useRef(null)

  useEffect(() => {
    if (location.pathname === displayed.location.pathname) return

    setPhase('out')
    timeoutRef.current = setTimeout(() => {
      setDisplayed({ location, outlet })
      setPhase('enter')
      requestAnimationFrame(() => setPhase('in'))
    }, 180)

    return () => clearTimeout(timeoutRef.current)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location, outlet])

  return (
    <div className={`route-transition route-transition--${phase}`} key={displayed.location.pathname}>
      {displayed.outlet}
    </div>
  )
}
