import { useState } from 'react'
import { submitReservation } from '../utils/api'
//import { submitReservation, DEMO_SOLD_OUT_SLOT } from '../utils/mockApi'
import './Reservations.css'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const initialForm = {
  timeSlot: '',
  guests: 2,
  name: '',
  email: '',
  phone: '',
}

function Reservations() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [result, setResult] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  function updateField(field, value) {
    setForm((f) => ({ ...f, [field]: value }))
  }

  function validate() {
    const newErrors = {}
    if (!form.timeSlot) newErrors.timeSlot = 'Please select a date and time.'
    if (!form.guests || form.guests < 1) newErrors.guests = 'Please enter at least 1 guest.'
    if (!form.name.trim()) newErrors.name = 'Please enter your name.'
    if (!form.email.trim()) {
      newErrors.email = 'Please enter your email address.'
    } else if (!EMAIL_REGEX.test(form.email.trim())) {
      newErrors.email = 'Please enter a valid email address.'
    }
    return newErrors
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const validationErrors = validate()
    setErrors(validationErrors)
    setResult(null)

    if (Object.keys(validationErrors).length > 0) return

    setSubmitting(true)
    const response = await submitReservation(form)
    setSubmitting(false)
    setResult(response)

    if (response.success) {
      setForm(initialForm)
    }
  }

  return (
    <div className="container section reservations-page">
      <div className="section-title">
        <span className="eyebrow">Book Your Table</span>
        <h1>Reservations</h1>
        <p>
          Reserve your table at Café Fausse. We'll confirm your booking and
          assign your table instantly.
        </p>
      </div>

      <form className="reservation-form" onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="timeSlot">Date &amp; Time</label>
          <input
            id="timeSlot"
            type="datetime-local"
            value={form.timeSlot}
            onChange={(e) => updateField('timeSlot', e.target.value)}
          />
          {errors.timeSlot && <span className="field-error">{errors.timeSlot}</span>}
          <button
            type="button"
            className="field-hint-btn"
            onClick={() => updateField('timeSlot', DEMO_SOLD_OUT_SLOT)}
          >
            Demo tip: click to try a fully booked time slot
          </button>
        </div>

        <div className="field">
          <label htmlFor="guests">Number of Guests</label>
          <input
            id="guests"
            type="number"
            min="1"
            max="20"
            value={form.guests}
            onChange={(e) => updateField('guests', Number(e.target.value))}
          />
          {errors.guests && <span className="field-error">{errors.guests}</span>}
        </div>

        <div className="field">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            type="text"
            value={form.name}
            onChange={(e) => updateField('name', e.target.value)}
          />
          {errors.name && <span className="field-error">{errors.name}</span>}
        </div>

        <div className="field">
          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            type="email"
            value={form.email}
            onChange={(e) => updateField('email', e.target.value)}
          />
          {errors.email && <span className="field-error">{errors.email}</span>}
        </div>

        <div className="field">
          <label htmlFor="phone">Phone Number (optional)</label>
          <input
            id="phone"
            type="tel"
            value={form.phone}
            onChange={(e) => updateField('phone', e.target.value)}
          />
        </div>

        <button type="submit" className="btn" disabled={submitting}>
          {submitting ? 'Booking…' : 'Reserve Table'}
        </button>
      </form>

      {result && (
        <div className={`alert ${result.success ? 'alert-success' : 'alert-error'}`}>
          {result.message}
        </div>
      )}
    </div>
  )
}

export default Reservations
