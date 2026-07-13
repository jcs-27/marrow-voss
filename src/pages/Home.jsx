import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import capabilities from '../data/capabilities.json'
import projects from '../data/projects.json'
import company from '../data/company.json'
import BlueprintBackdrop from '../components/BlueprintBackdrop.jsx'
import Reveal from '../hooks/Reveal.jsx'
import { useCountUp } from '../hooks/useCountUp.js'
import './pages.css'

function Stat({ stat, active }) {
  const display = useCountUp(stat.value, { start: active })
  return (
    <div className="stats-bar__item">
      <div className="stats-bar__value">{display}</div>
      <div className="stats-bar__label">{stat.label}</div>
    </div>
  )
}

export default function Home() {
  const featured = projects.slice(0, 3)
  const [statsActive, setStatsActive] = useState(false)

  return (
    <>
      <section className="hero">
        <BlueprintBackdrop />
        <div className="container hero__inner">
          <div className="eyebrow"><span className="benchmark" aria-hidden="true" />Design-Build &amp; General Contracting</div>
          <h1 className="hero__headline">
            Institutional delivery,<br />held to a bonded standard.
          </h1>
          <p className="hero__sub">
            Marrow &amp; Voss has self-performed healthcare, industrial, retail, education, and
            civic work for twenty-four years, backed by ${company.stats[1].value.replace('$','')}
            {' '}in aggregate bonding capacity and an EMR rating of {company.stats[3].value}.
          </p>
          <div className="hero__actions">
            <Link to="/contact" className="btn btn-primary">Request a Bid</Link>
            <Link to="/case-studies" className="btn btn-ghost">Review Case Studies</Link>
          </div>
        </div>
      </section>

      <section className="stats-bar">
        <div
          className="container stats-bar__grid"
          ref={(node) => {
            if (!node || statsActive) return
            const obs = new IntersectionObserver(
              (entries) => entries.forEach((e) => e.isIntersecting && setStatsActive(true)),
              { threshold: 0.4 }
            )
            obs.observe(node)
          }}
        >
          {company.stats.map((s) => (
            <Stat stat={s} key={s.label} active={statsActive} />
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal className="section__head">
            <div className="eyebrow"><span className="benchmark" aria-hidden="true" />Capabilities</div>
            <h2>Four services. One accountable team.</h2>
          </Reveal>
          <div className="cap-grid">
            {capabilities.map((c, i) => (
              <Reveal as="div" className="cap-grid__item" key={c.id} delay={i * 80}>
                <span className="cap-grid__index">{String(i + 1).padStart(2, '0')}</span>
                <h3>{c.name}</h3>
                <p>{c.summary}</p>
              </Reveal>
            ))}
          </div>
          <Link to="/capabilities" className="btn btn-ghost section__more">View All Capabilities</Link>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container">
          <Reveal className="section__head">
            <div className="eyebrow"><span className="benchmark" aria-hidden="true" />Selected Work</div>
            <h2>Recent case studies</h2>
          </Reveal>
          <div className="home-projects-grid">
            {featured.map((p, i) => (
              <Reveal as={Link} to="/case-studies" key={p.id} className="home-project" delay={i * 90}>
                <div
                  className="home-project__media"
                  style={{ backgroundImage: `url(https://picsum.photos/seed/${p.id}/480/300)` }}
                />
                <div className="home-project__body">
                  <span className="home-project__sector">{p.sector}</span>
                  <h3>{p.name}</h3>
                  <p>{p.sqft} · {p.timeline}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Link to="/case-studies" className="btn btn-dark section__more">View All Case Studies</Link>
        </div>
      </section>

      <section className="section">
        <Reveal as="div" className="container cert-band">
          <div className="eyebrow"><span className="benchmark" aria-hidden="true" />Safety &amp; Certifications</div>
          <div className="cert-band__list">
            {company.certifications.map((c) => (
              <span key={c}>{c}</span>
            ))}
          </div>
        </Reveal>
      </section>
    </>
  )
}
