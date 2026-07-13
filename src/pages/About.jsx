import React from 'react'
import leadership from '../data/leadership.json'
import company from '../data/company.json'
import Reveal from '../hooks/Reveal.jsx'
import './pages.css'

const MILESTONES = [
  { year: '2001', text: 'Founded in Furlong, PA as a self-perform concrete and structural firm.' },
  { year: '2009', text: 'Opened the Blackwood, OH regional office to serve industrial clients.' },
  { year: '2016', text: 'Crossed $1M SF delivered; added design-build as a core service line.' },
  { year: '2024', text: 'Opened Thistledown, TX office; bonding capacity reaches $40M aggregate.' },
]

export default function About() {
  return (
    <>
      <section className="section">
        <div className="container">
          <Reveal className="section__head">
            <div className="eyebrow"><span className="benchmark" aria-hidden="true" />About</div>
            <h1>Built by field leadership, not just an office.</h1>
            <p>
              Marrow &amp; Voss Construction was founded in {MILESTONES[0].year} on the premise that
              a general contractor should be led by people who have run a jobsite, not just
              estimated one. Today the firm self-performs core scopes and holds every
              subcontractor to the same standard across {company.offices.length} regional offices.
            </p>
          </Reveal>

          <div className="timeline">
            {MILESTONES.map((m, i) => (
              <Reveal as="div" className="timeline__item" key={m.year} delay={i * 90}>
                <div className="timeline__year">{m.year}</div>
                <p>{m.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container">
          <Reveal className="section__head">
            <div className="eyebrow"><span className="benchmark" aria-hidden="true" />Leadership</div>
            <h2>The executive committee</h2>
          </Reveal>
          <div className="leadership-grid">
            {leadership.map((l, i) => (
              <Reveal as="div" className="leader-card" key={l.id} delay={i * 90}>
                <div
                  className="leader-card__avatar"
                  style={{ backgroundImage: `url(https://picsum.photos/seed/${l.id}/320/400)` }}
                  aria-hidden="true"
                />
                <h3>{l.name}</h3>
                <div className="leader-card__title">{l.title}</div>
                <p>{l.bio}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
