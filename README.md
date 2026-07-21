# Café Fausse — Front End

React + Vite front end for the Café Fausse restaurant website, built to the
project's SRS: Home, Menu, Reservations, About Us, and Gallery pages, plus a
newsletter signup.

This is the **front end only**. The reservation and newsletter forms use a
mock, in-memory API (`src/utils/mockApi.js`) that simulates the real Flask +
PostgreSQL backend described in the SRS — full client-side validation, a
random-table-assignment success flow, and a "fully booked" error flow — so
the UI can be reviewed end-to-end before the backend exists. Swapping in the
real API later means replacing the calls in that one file.

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (typically http://localhost:5173).

Other scripts:

```bash
npm run build    # production build to dist/
npm run preview  # preview the production build locally
npm run lint      # oxlint
```

## Project structure

```
src/
  components/   Navbar, Footer, NewsletterSignup, Lightbox, PlaceholderImage
  pages/        Home, Menu, Reservations, AboutUs, Gallery
  data/         menu.js, awardsAndReviews.js (site content)
  utils/        mockApi.js (simulated backend)
```

## Notes

- Images are placeholders from picsum.photos — swap `PlaceholderImage` usages
  for real restaurant photography when available.
- On the Reservations page, use the "Demo tip" link to prefill a pre-seeded,
  fully booked time slot and see the error-handling flow.
- Contact details (address/phone) are placeholder values from the project
  brief and should be updated to the restaurant's real information.
