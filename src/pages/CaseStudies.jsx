import React, { useMemo, useState } from 'react'
import projects from '../data/projects.json'
import ProjectCard from '../components/ProjectCard.jsx'
import './pages.css'

export default function CaseStudies() {
  const sectors = useMemo(
    () => ['All', ...Array.from(new Set(projects.map((p) => p.sector)))],
    []
  )
  const [active, setActive] = useState('All')

  const filtered = active === 'All' ? projects : projects.filter((p) => p.sector === active)

  return (
    <section className="section">
      <div className="container">
        <div className="section__head">
          <div className="eyebrow"><span className="benchmark" aria-hidden="true" />Case Studies</div>
          <h1>Work delivered across six sectors.</h1>
          <p>Filter by sector to review projects most comparable to yours.</p>
        </div>

        <div className="filter-bar" role="group" aria-label="Filter case studies by sector">
          {sectors.map((s) => (
            <button
              key={s}
              className={`filter-bar__btn ${active === s ? 'filter-bar__btn--active' : ''}`}
              onClick={() => setActive(s)}
              aria-pressed={active === s}
            >
              {s}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filtered.length === 0 && (
            <p className="projects-grid__empty">No projects in this sector yet.</p>
          )}
          {filtered.map((p, i) => (
            <ProjectCard project={p} key={p.id} delay={(i % 3) * 90} />
          ))}
        </div>
      </div>
    </section>
  )
}
