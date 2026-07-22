import React, { useState } from "react";
import { signUpForNewsletter } from "../api";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Newsletter({ compact = false }) {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [status, setStatus] = useState(null); // { type: 'success' | 'error', message }
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!EMAIL_RE.test(email)) {
      setStatus({ type: "error", message: "Please enter a valid email address." });
      return;
    }
    setSubmitting(true);
    setStatus(null);
    try {
      const { ok, data } = await signUpForNewsletter({ email, name });
      if (ok) {
        setStatus({ type: "success", message: data.message || "You're subscribed!" });
        setEmail("");
        setName("");
      } else {
        const msg =
          (data.errors && Object.values(data.errors)[0]) ||
          data.message ||
          "Something went wrong. Please try again.";
        setStatus({ type: "error", message: msg });
      }
    } catch (err) {
      setStatus({ type: "error", message: "Network error. Is the backend running?" });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      className={`newsletter ${compact ? "newsletter--compact" : ""}`}
      onSubmit={handleSubmit}
      noValidate
    >
      {!compact && (
        <div className="field">
          <label htmlFor="newsletter-name">Name (optional)</label>
          <input
            id="newsletter-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
          />
        </div>
      )}
      <div className="newsletter__row">
        <input
          aria-label="Email address"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@email.com"
        />
        <button className="btn btn--gold" type="submit" disabled={submitting}>
          {submitting ? "Sending…" : "Subscribe"}
        </button>
      </div>
      {status && (
        <p className={`newsletter__status newsletter__status--${status.type}`}>
          {status.message}
        </p>
      )}
    </form>
  );
}
