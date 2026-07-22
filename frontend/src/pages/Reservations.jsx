import React, { useState } from "react";
import { createReservation } from "../api";
import "../styles/reservations.css";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const INITIAL_FORM = {
  date: "",
  time: "",
  guests: "2",
  customer_name: "",
  email: "",
  phone_number: "",
};

function validate(form) {
  const errors = {};
  if (!form.customer_name.trim()) errors.customer_name = "Please tell us your name.";
  if (!EMAIL_RE.test(form.email)) errors.email = "Enter a valid email address.";
  if (!form.date) errors.date = "Choose a date.";
  if (!form.time) errors.time = "Choose a time.";
  const guests = Number(form.guests);
  if (!guests || guests < 1 || guests > 20) {
    errors.guests = "Party size must be between 1 and 20.";
  }
  return errors;
}

export default function Reservations() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null); // { type, message }

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setResult(null);
      return;
    }

    setSubmitting(true);
    setResult(null);
    try {
      const time_slot = `${form.date}T${form.time}:00`;
      const { ok, data } = await createReservation({
        customer_name: form.customer_name,
        email: form.email,
        phone_number: form.phone_number,
        time_slot,
        guests: form.guests,
      });

      if (ok && data.success) {
        setResult({ type: "success", message: data.message });
        setForm(INITIAL_FORM);
        setErrors({});
      } else {
        setResult({
          type: "error",
          message:
            data.message ||
            (data.errors && Object.values(data.errors).join(" ")) ||
            "We couldn't complete that booking. Please try again.",
        });
      }
    } catch (err) {
      setResult({
        type: "error",
        message: "Network error — please confirm the backend server is running.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  const today = new Date().toISOString().split("T")[0];

  return (
    <>
      <section className="page-hero page-hero--reservations">
        <div className="container">
          <span className="eyebrow" style={{ color: "var(--color-gold-soft)" }}>
            Reservations
          </span>
          <h1>Save your table.</h1>
        </div>
      </section>

      <section className="section">
        <div className="container reservations__layout">
          <div className="reservations__notes">
            <h2>Good to know</h2>
            <p>
              We hold reservations for 15 minutes past the booked time. Parties
              larger than 8 should call us directly at (202) 555-4567.
            </p>
            <p>
              Every booking is confirmed instantly — if a time slot is fully
              reserved, we'll ask you to pick another.
            </p>
          </div>

          <form className="reservations__form card" onSubmit={handleSubmit} noValidate>
            {result && (
              <div className={`form-message form-message--${result.type}`} role="status">
                {result.message}
              </div>
            )}

            <div className="field-row">
              <div className="field">
                <label htmlFor="res-date">Date</label>
                <input
                  id="res-date"
                  type="date"
                  min={today}
                  value={form.date}
                  onChange={(e) => update("date", e.target.value)}
                />
                {errors.date && <span className="field-error">{errors.date}</span>}
              </div>
              <div className="field">
                <label htmlFor="res-time">Time</label>
                <input
                  id="res-time"
                  type="time"
                  value={form.time}
                  onChange={(e) => update("time", e.target.value)}
                />
                {errors.time && <span className="field-error">{errors.time}</span>}
              </div>
            </div>

            <div className="field">
              <label htmlFor="res-guests">Number of Guests</label>
              <select
                id="res-guests"
                value={form.guests}
                onChange={(e) => update("guests", e.target.value)}
              >
                {Array.from({ length: 20 }, (_, i) => i + 1).map((n) => (
                  <option key={n} value={n}>
                    {n} {n === 1 ? "guest" : "guests"}
                  </option>
                ))}
              </select>
              {errors.guests && <span className="field-error">{errors.guests}</span>}
            </div>

            <div className="field">
              <label htmlFor="res-name">Name</label>
              <input
                id="res-name"
                type="text"
                value={form.customer_name}
                onChange={(e) => update("customer_name", e.target.value)}
                placeholder="Full name"
              />
              {errors.customer_name && (
                <span className="field-error">{errors.customer_name}</span>
              )}
            </div>

            <div className="field-row">
              <div className="field">
                <label htmlFor="res-email">Email Address</label>
                <input
                  id="res-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => update("email", e.target.value)}
                  placeholder="you@email.com"
                />
                {errors.email && <span className="field-error">{errors.email}</span>}
              </div>
              <div className="field">
                <label htmlFor="res-phone">Phone Number (optional)</label>
                <input
                  id="res-phone"
                  type="tel"
                  value={form.phone_number}
                  onChange={(e) => update("phone_number", e.target.value)}
                  placeholder="(202) 555-0100"
                />
              </div>
            </div>

            <button className="btn btn--gold reservations__submit" type="submit" disabled={submitting}>
              {submitting ? "Booking…" : "Confirm Reservation"}
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
