import React, { useState } from 'react'
import './pages.css'

const PROJECT_TYPES = [
  'Healthcare',
  'Industrial',
  'Retail',
  'Education',
  'Civic',
  'Corporate',
  'Other',
]

const BUDGET_RANGES = [
  'Under $1M',
  '$1M – $5M',
  '$5M – $20M',
  '$20M – $50M',
  'Over $50M',
]

const INITIAL_STATE = {
  name: '',
  company: '',
  email: '',
  phone: '',
  projectType: '',
  budgetRange: '',
  timeline: '',
  message: '',
}

function validate(values) {
  const errors = {}

  if (!values.name.trim()) errors.name = 'Enter your full name.'

  if (!values.company.trim()) errors.company = 'Enter your company name.'

  if (!values.email.trim()) {
    errors.email = 'Enter an email address.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = 'Enter a valid email address.'
  }

  if (values.phone && !/^[\d\s()+-]{7,}$/.test(values.phone)) {
    errors.phone = 'Enter a valid phone number.'
  }

  if (!values.projectType) errors.projectType = 'Select a project type.'
  if (!values.budgetRange) errors.budgetRange = 'Select an estimated budget range.'

  if (!values.message.trim()) {
    errors.message = 'Add a short project description.'
  } else if (values.message.trim().length < 20) {
    errors.message = 'Add a bit more detail (at least 20 characters).'
  }

  return errors
}

export default function Contact() {
  const [values, setValues] = useState(INITIAL_STATE)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [submitted, setSubmitted] = useState(false)

  function handleChange(e) {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
  }

  function handleBlur(e) {
    const { name } = e.target
    setTouched((t) => ({ ...t, [name]: true }))
    setErrors(validate({ ...values }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)
    setTouched(
      Object.keys(INITIAL_STATE).reduce((acc, key) => ({ ...acc, [key]: true }), {})
    )
    if (Object.keys(nextErrors).length === 0) {
      // In production this posts to an intake endpoint or email service.
      setSubmitted(true)
    }
  }

  const showError = (field) => touched[field] && errors[field]

  if (submitted) {
    return (
      <section className="section">
        <div className="container">
          <div className="form__success">
            <strong>Request received.</strong> A member of our pre-construction team will follow
            up within one business day to confirm scope and schedule a walkthrough.
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="section">
      <div className="container contact-layout">
        <div className="contact-info">
          <div className="eyebrow"><span className="benchmark" aria-hidden="true" />Contact</div>
          <h2>Request a bid</h2>
          <p>
            Tell us about the project and a member of our estimating team will follow up
            to scope the opportunity and confirm bonding requirements.
          </p>

          <dl className="contact-info__block">
            <dt>Estimating</dt>
            <dd>estimating@marrowvoss.com</dd>
            <dt>Headquarters</dt>
            <dd>Furlong, PA · (614) 555-0148</dd>
            <dt>Response time</dt>
            <dd>One business day for qualified RFPs</dd>
          </dl>
        </div>

        <form className="form" noValidate onSubmit={handleSubmit}>
          <div className="form__row">
            <div className={`field ${showError('name') ? 'field--error' : ''}`}>
              <label htmlFor="name">Full name</label>
              <input
                id="name"
                name="name"
                type="text"
                value={values.name}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={!!showError('name')}
              />
              {showError('name') && <span className="field__error">{errors.name}</span>}
            </div>

            <div className={`field ${showError('company') ? 'field--error' : ''}`}>
              <label htmlFor="company">Company</label>
              <input
                id="company"
                name="company"
                type="text"
                value={values.company}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={!!showError('company')}
              />
              {showError('company') && <span className="field__error">{errors.company}</span>}
            </div>
          </div>

          <div className="form__row">
            <div className={`field ${showError('email') ? 'field--error' : ''}`}>
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={!!showError('email')}
              />
              {showError('email') && <span className="field__error">{errors.email}</span>}
            </div>

            <div className={`field ${showError('phone') ? 'field--error' : ''}`}>
              <label htmlFor="phone">Phone (optional)</label>
              <input
                id="phone"
                name="phone"
                type="tel"
                value={values.phone}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={!!showError('phone')}
              />
              {showError('phone') && <span className="field__error">{errors.phone}</span>}
            </div>
          </div>

          <div className="form__row">
            <div className={`field ${showError('projectType') ? 'field--error' : ''}`}>
              <label htmlFor="projectType">Project type</label>
              <select
                id="projectType"
                name="projectType"
                value={values.projectType}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={!!showError('projectType')}
              >
                <option value="">Select one</option>
                {PROJECT_TYPES.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
              {showError('projectType') && <span className="field__error">{errors.projectType}</span>}
            </div>

            <div className={`field ${showError('budgetRange') ? 'field--error' : ''}`}>
              <label htmlFor="budgetRange">Estimated budget</label>
              <select
                id="budgetRange"
                name="budgetRange"
                value={values.budgetRange}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={!!showError('budgetRange')}
              >
                <option value="">Select one</option>
                {BUDGET_RANGES.map((b) => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
              {showError('budgetRange') && <span className="field__error">{errors.budgetRange}</span>}
            </div>
          </div>

          <div className="field">
            <label htmlFor="timeline">Target start date (optional)</label>
            <input
              id="timeline"
              name="timeline"
              type="text"
              placeholder="e.g. Q1 2027"
              value={values.timeline}
              onChange={handleChange}
              onBlur={handleBlur}
            />
          </div>

          <div className={`field ${showError('message') ? 'field--error' : ''}`}>
            <label htmlFor="message">Project description</label>
            <textarea
              id="message"
              name="message"
              rows={5}
              value={values.message}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={!!showError('message')}
            />
            {showError('message') && <span className="field__error">{errors.message}</span>}
          </div>

          <button type="submit" className="btn btn-primary form__submit">
            Submit Request
          </button>
        </form>
      </div>
    </section>
  )
}
