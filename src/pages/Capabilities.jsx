import React from 'react'
import capabilities from '../data/capabilities.json'
import Reveal from '../hooks/Reveal.jsx'
import './pages.css'

export default function Capabilities() {
  return (
    <section className="section">
      <div className="container">
        <Reveal className="section__head">
          <div className="eyebrow"><span className="benchmark" aria-hidden="true" />Capabilities</div>
          <h1>Every phase, one contractor of record.</h1>
          <p>
            We structure our services around how capital projects actually get built —
            not around a menu of trades. Each capability below can stand alone or combine
            into a single delivery contract.
          </p>
        </Reveal>

        {capabilities.map((c, i) => (
          <Reveal as="div" className="cap-page__item" key={c.id} delay={i * 70}>
            <span className="cap-page__index">{String(i + 1).padStart(2, '0')}</span>
            <div>
              <h3>{c.name}</h3>
              <p className="cap-page__summary">{c.summary}</p>
              <p>{c.detail}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
