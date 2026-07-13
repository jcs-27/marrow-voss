import React from 'react'
import { Link } from 'react-router-dom'
import './pages.css'

export default function NotFound() {
  return (
    <section className="not-found">
      <div className="container">
        <div className="eyebrow" style={{ justifyContent: 'center' }}>
          <span className="benchmark" aria-hidden="true" />404
        </div>
        <h1>Page not found</h1>
        <p style={{ margin: '0 auto 2rem' }}>The page you're looking for doesn't exist or has moved.</p>
        <Link to="/" className="btn btn-primary">Return Home</Link>
      </div>
    </section>
  )
}
