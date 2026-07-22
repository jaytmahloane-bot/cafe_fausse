import { useState } from 'react'
//import { submitNewsletterSignup } from '../utils/mockApi'
import { submitNewsletterSignup } from '../utils/api'
import './NewsletterSignup.css'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function NewsletterSignup() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [result, setResult] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setResult(null)

    if (!email.trim()) {
      setError('Please enter your email address.')
      return
    }
    if (!EMAIL_REGEX.test(email.trim())) {
      setError('Please enter a valid email address.')
      return
    }

    setError('')
    setSubmitting(true)
    const response = await submitNewsletterSignup(email.trim())
    setSubmitting(false)
    setResult(response)
    if (response.success) setEmail('')
  }

  return (
    <div className="newsletter">
      <h3>Join Our Newsletter</h3>
      <p>Get news on seasonal menus, events, and special offers.</p>

      <form className="newsletter-form" onSubmit={handleSubmit} noValidate>
        <input
          type="email"
          placeholder="you@example.com"
          aria-label="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button type="submit" className="btn" disabled={submitting}>
          {submitting ? 'Signing up…' : 'Sign Up'}
        </button>
      </form>

      {error && <p className="field-error">{error}</p>}
      {result && (
        <p className={result.success ? 'newsletter-success' : 'field-error'}>
          {result.message}
        </p>
      )}
    </div>
  )
}

export default NewsletterSignup
