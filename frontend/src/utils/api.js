
/*const TOTAL_TABLES = 30

// In-memory store simulating the backend for this front-end-only build.
// TODO: replace this whole module with real Flask API calls (fetch to
// /api/reservations and /api/newsletter) once the backend is available.
const bookedTablesBySlot = new Map()

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

// Pre-seed today's 7:00 PM slot as fully booked so the "sold out" flow
// (FR-9 error path) can be demonstrated without manually booking 30 tables.
export const DEMO_SOLD_OUT_SLOT = (() => {
  const d = new Date()
  d.setHours(19, 0, 0, 0)
  const pad = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T19:00`
})()

bookedTablesBySlot.set(
  DEMO_SOLD_OUT_SLOT,
  new Set(Array.from({ length: TOTAL_TABLES }, (_, i) => i + 1))
)

export async function submitReservation({ timeSlot, guests, name, email, phone }) {
  await delay(500)

  const booked = bookedTablesBySlot.get(timeSlot) || new Set()

  if (booked.size >= TOTAL_TABLES) {
    return {
      success: false,
      message: 'Sorry, that time slot is fully booked. Please choose another time.',
    }
  }

  let table
  do {
    table = Math.floor(Math.random() * TOTAL_TABLES) + 1
  } while (booked.has(table))

  booked.add(table)
  bookedTablesBySlot.set(timeSlot, booked)

  return {
    success: true,
    message: `Reservation confirmed for ${name}, party of ${guests}, on ${new Date(
      timeSlot
    ).toLocaleString(undefined, {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    })}. You've been assigned Table ${table}.`,
    table,
    customer: { name, email, phone },
  }
}

export async function submitNewsletterSignup(email) {
  await delay(400)
  return {
    success: true,
    message: `Thanks! ${email} has been added to the Café Fausse newsletter.`,
  }
}
*/
const API_BASE = "http://127.0.0.1:5000/api";

export async function submitReservation({ timeSlot, guests, name, email, phone }) {
  try {
    const res = await fetch(`${API_BASE}/reservations`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        customer_name: name,
        email,
        phone_number: phone,
        time_slot: timeSlot,
        guests,
      }),
    });
    const data = await res.json();

    if (res.ok && data.success) {
      return {
        success: true,
        message: data.message,
        table: data.reservation?.table_number,
        customer: { name, email, phone },
      };
    }

    return {
      success: false,
      message:
        data.message ||
        (data.errors && Object.values(data.errors).join(" ")) ||
        "Something went wrong. Please try again.",
    };
  } catch (err) {
    return {
      success: false,
      message: "Network error — is the backend server running on port 5000?",
    };
  }
}

export async function submitNewsletterSignup(email) {
  try {
    const res = await fetch(`${API_BASE}/newsletter`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    const data = await res.json();

    if (res.ok && data.success) {
      return { success: true, message: data.message };
    }
    return {
      success: false,
      message:
        data.message ||
        (data.errors && Object.values(data.errors).join(" ")) ||
        "Something went wrong. Please try again.",
    };
  } catch (err) {
    return {
      success: false,
      message: "Network error — is the backend server running on port 5000?",
    };
  }
}