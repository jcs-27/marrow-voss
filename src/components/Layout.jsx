import React, { useEffect, useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import RouteTransition from './RouteTransition.jsx'
import company from '../data/company.json'
import './layout.css'

const NAV_LINKS = [
  { to: '/capabilities', label: 'Capabilities' },
  { to: '/case-studies', label: 'Case Studies' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export default function Layout() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' })
  }, [location.pathname])

  return (
    <div className="site">
      <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
        <div className="container nav__row">
          <Link to="/" className="nav__logo" aria-label="Marrow & Voss Construction — Home">
            <span className="benchmark" aria-hidden="true" />
            <span className="nav__wordmark">
              MARROW <span className="nav__amp">&amp;</span> VOSS
            </span>
          </Link>

          <nav className="nav__links" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) => `nav__link ${isActive ? 'nav__link--active' : ''}`}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <Link to="/contact" className="btn btn-primary nav__cta">
            Request a Bid
          </Link>

          <button
            className="nav__burger"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>

        {menuOpen && (
          <nav className="nav__mobile" aria-label="Mobile">
            {NAV_LINKS.map((link) => (
              <NavLink key={link.to} to={link.to} className="nav__mobile-link">
                {link.label}
              </NavLink>
            ))}
            <Link to="/contact" className="btn btn-primary nav__mobile-cta">
              Request a Bid
            </Link>
          </nav>
        )}
      </header>

      <main className="site__main">
        <RouteTransition />
      </main>

      <footer className="footer">
        <div className="container footer__grid">
          <div className="footer__col">
            <div className="nav__logo footer__logo">
              <span className="benchmark" aria-hidden="true" />
              <span className="nav__wordmark">MARROW &amp; VOSS</span>
            </div>
            <p className="footer__tagline">
              Design-build and general contracting for institutional and commercial owners.
            </p>
          </div>

          <div className="footer__col">
            <div className="eyebrow"><span className="benchmark" aria-hidden="true" />Offices</div>
            <ul className="footer__list">
              {company.offices.map((o) => (
                <li key={o.city}>
                  <strong>{o.city}</strong> — {o.role}
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <div className="eyebrow"><span className="benchmark" aria-hidden="true" />Licensing</div>
            <ul className="footer__list footer__list--mono">
              <li>General Contractor Lic. #GC-041887</li>
              <li>Bonding Capacity: {company.stats[1].value} aggregate</li>
              <li>EMR Rating: {company.stats[3].value}</li>
            </ul>
          </div>

          <div className="footer__col">
            <div className="eyebrow"><span className="benchmark" aria-hidden="true" />Contact</div>
            <ul className="footer__list">
              <li>estimating@marrowvoss.com</li>
              <li>(614) 555-0148</li>
            </ul>
          </div>
        </div>

        <div className="container footer__bottom">
          <span>© {new Date().getFullYear()} Marrow &amp; Voss Construction, Inc. All rights reserved.</span>
          <span>Furlong · Blackwood · Thistledown</span>
        </div>
      </footer>
    </div>
  )
}
