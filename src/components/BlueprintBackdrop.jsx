import React from 'react'

/*
 * Decorative animated backdrop for the hero — a faint drafting/blueprint
 * grid with two slowly-traveling survey lines and a rotating benchmark
 * compass ring. Entirely CSS-driven (see .blueprint-bg rules in pages.css),
 * so it stays cheap and pauses automatically under prefers-reduced-motion.
 */
export default function BlueprintBackdrop() {
  return (
    <svg
      className="blueprint-bg"
      viewBox="0 0 1200 700"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
          <path d="M 60 0 L 0 0 0 60" fill="none" stroke="currentColor" strokeWidth="0.5" />
        </pattern>
      </defs>
      <rect width="1200" height="700" fill="url(#grid)" className="blueprint-bg__grid" />

      <line x1="0" y1="140" x2="1200" y2="140" className="blueprint-bg__line blueprint-bg__line--1" />
      <line x1="0" y1="520" x2="1200" y2="520" className="blueprint-bg__line blueprint-bg__line--2" />

      <g className="blueprint-bg__compass" transform="translate(1040,120)">
        <circle r="46" fill="none" stroke="currentColor" strokeWidth="1" />
        <circle r="2.4" fill="currentColor" />
        <line x1="0" y1="-46" x2="0" y2="-58" stroke="currentColor" strokeWidth="1" />
        <line x1="0" y1="46" x2="0" y2="58" stroke="currentColor" strokeWidth="1" />
        <line x1="-46" y1="0" x2="-58" y2="0" stroke="currentColor" strokeWidth="1" />
        <line x1="46" y1="0" x2="58" y2="0" stroke="currentColor" strokeWidth="1" />
      </g>
    </svg>
  )
}
