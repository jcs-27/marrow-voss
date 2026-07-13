import { useEffect, useRef, useState } from 'react'

/*
 * Animates the leading integer/decimal portion of a stat value ("24",
 * "$40M", "3.1M SF", "0.68") from 0 up to its real value once visible,
 * keeping any prefix/suffix (currency signs, "M SF", etc.) static.
 */
export function useCountUp(value, { duration = 1100, start = false } = {}) {
  const match = String(value).match(/^(\D*)([\d.]+)(.*)$/)
  const prefix = match ? match[1] : ''
  const target = match ? parseFloat(match[2]) : 0
  const decimals = match && match[2].includes('.') ? match[2].split('.')[1].length : 0
  const suffix = match ? match[3] : ''

  const [display, setDisplay] = useState(match ? `${prefix}0${suffix}` : value)
  const started = useRef(false)

  useEffect(() => {
    if (!start || started.current || !match) return
    started.current = true

    const startTime = performance.now()
    function tick(now) {
      const progress = Math.min((now - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = (target * eased).toFixed(decimals)
      setDisplay(`${prefix}${current}${suffix}`)
      if (progress < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [start]) // eslint-disable-line react-hooks/exhaustive-deps

  return display
}
