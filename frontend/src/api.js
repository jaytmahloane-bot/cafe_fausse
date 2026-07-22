const API_BASE = process.env.REACT_APP_API_BASE || "/api";

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  return { ok: res.ok, status: res.status, data };
}

export function createReservation(payload) {
  return request("/reservations", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function signUpForNewsletter(payload) {
  return request("/newsletter", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}
