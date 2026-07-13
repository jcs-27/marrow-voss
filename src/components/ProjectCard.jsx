import React, { useRef } from 'react'
import Reveal from '../hooks/Reveal.jsx'
import './project-card.css'

export default function ProjectCard({ project, delay = 0 }) {
  const cardRef = useRef(null)

  function handleMouseMove(e) {
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    card.style.setProperty('--tilt-x', `${(-y * 6).toFixed(2)}deg`)
    card.style.setProperty('--tilt-y', `${(x * 6).toFixed(2)}deg`)
  }

  function handleMouseLeave() {
    const card = cardRef.current
    if (!card) return
    card.style.setProperty('--tilt-x', '0deg')
    card.style.setProperty('--tilt-y', '0deg')
  }

  return (
    <Reveal as="article" className="project-card" delay={delay}>
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="project-card__tilt"
      >
        <div
          className="project-card__media"
          style={{ backgroundImage: `url(https://picsum.photos/seed/${project.id}/560/380)` }}
        >
          <span className="project-card__sector">{project.sector}</span>
        </div>
        <div className="project-card__body">
          <h3 className="project-card__name">{project.name}</h3>
          <p className="project-card__location">{project.location}</p>

          <dl className="project-card__specs">
            <div>
              <dt>Size</dt>
              <dd>{project.sqft}</dd>
            </div>
            <div>
              <dt>Timeline</dt>
              <dd>{project.timeline}</dd>
            </div>
            <div>
              <dt>Delivery</dt>
              <dd>{project.delivery}</dd>
            </div>
          </dl>

          <p className="project-card__outcome">{project.outcome}</p>
        </div>
      </div>
    </Reveal>
  )
}
