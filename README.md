# Café Fausse — Web Application

A full-stack website for the fictional fine-dining restaurant Café Fausse, built to
satisfy the accompanying Software Requirements Specification (SRS): a React/JSX
front-end, a Flask back-end, and a PostgreSQL database that powers a live table
reservation system and newsletter signup.

## Stack

- **Front-end:** React 18 (JSX), React Router, plain CSS (Grid + Flexbox), `fetch` for API calls
- **Back-end:** Flask, Flask-SQLAlchemy, Flask-CORS
- **Database:** PostgreSQL (`customers` and `reservations` tables)

## Project Structure

```
cafe-fausse/
├── backend/
│   ├── app.py            # Flask app + API routes
│   ├── models.py         # SQLAlchemy models (Customer, Reservation)
│   ├── config.py         # Configuration (reads from .env)
│   ├── requirements.txt
│   └── .env.example
└── frontend/
    ├── public/index.html
    └── src/
        ├── pages/         # Home, Menu, Reservations, About, Gallery
        ├── components/    # Navbar, Footer, Newsletter, Divider
        ├── styles/        # CSS (variables, global, per-page)
        ├── api.js         # fetch helpers for the Flask API
        └── App.js / index.js
```

## Pages & Features (mapped to the SRS)

| Page | Requirements covered |
|---|---|
| Home | FR-1 – FR-4: name, contact info & hours, imagery, navigation |
| Menu | FR-5: categorized menu (Starters, Mains, Desserts, Beverages) with prices |
| Reservations | FR-6 – FR-9: booking form, validation, random table assignment, success/error messaging |
| About Us | FR-10 – FR-11: restaurant history and founder biographies |
| Gallery | FR-12 – FR-14: image grid with lightbox, awards, and reviews |
| Footer (all pages) | FR-15 – FR-16: newsletter signup with validation, stored in the database |

Back-end logic (FR-17, FR-18): the `/api/reservations` endpoint inserts/updates a
customer record, checks how many of the 30 tables are already booked for the chosen
time slot, and — if one is free — randomly assigns an available table number and
returns a confirmation. If all 30 tables are taken for that slot, it returns a 409
with a message asking the customer to choose another time.

## Prerequisites

- Node.js 18+ and npm
- Python 3.10+
- A running PostgreSQL server

## 1. Database setup

Create a database (name can be anything, just match it in `.env`):

```bash
createdb cafe_fausse
```

The Flask app creates the `customers` and `reservations` tables automatically on
startup (`db.create_all()`), so no manual migration step is required.

## 2. Back-end setup

```bash
cd backend
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt

cp .env.example .env             # then edit DATABASE_URL if needed
python app.py
```

The API runs at `http://localhost:5000`. Key endpoints:

- `POST /api/reservations` — body: `{ customer_name, email, phone_number, time_slot (ISO 8601), guests }`
- `GET  /api/reservations` — lists all reservations (used to verify DB state)
- `POST /api/newsletter` — body: `{ email, name }`
- `GET  /api/customers` — lists all customers (used to verify DB state)

## 3. Front-end setup

```bash
cd frontend
npm install
npm start
```

The site runs at `http://localhost:3000` and proxies `/api/*` requests to the Flask
server on port 5000 (see the `"proxy"` field in `frontend/package.json`).

## Verifying reservation/newsletter effects on the database

During the demo, after submitting a reservation or newsletter signup in the browser,
show the resulting row directly in the database rather than through an admin page,
e.g.:

```bash
psql cafe_fausse -c "SELECT * FROM reservations ORDER BY reservation_id DESC LIMIT 5;"
psql cafe_fausse -c "SELECT * FROM customers ORDER BY customer_id DESC LIMIT 5;"
```

or open the `GET /api/reservations` / `GET /api/customers` endpoints directly in a
browser tab.

## Notes on images

Four photos in `frontend/public/images/` (`home-cafe-fausse.webp`,
`gallery-cafe-interior.webp`, `gallery-ribeye-steak.webp`,
`gallery-special-event.webp`) are the restaurant's own photography and are used
for the home hero, the About Us dining-room shot, and three Gallery entries. The
remaining Gallery images (pasta, tiramisu, wine) are Unsplash placeholders —
swap in your own royalty-free or AI-generated photography for those before using
this outside of a class project.

## Design

Visual identity: a warm ivory/charcoal palette with deep burgundy and antique gold
accents, Playfair Display for headings and Jost for body text, and a hand-drawn
olive-branch divider used as a recurring signature motif between sections.
# Testing
# Tumane
