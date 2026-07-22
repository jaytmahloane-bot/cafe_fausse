# AI Tooling Summary

This project was built with Claude (Anthropic) as the primary AI coding assistant.

## How it was used

- **Requirements extraction:** The SRS PDF was loaded directly into the assistant,
  which parsed the functional requirements (FR-1 through FR-18) and non-functional
  requirements into a structured feature checklist before any code was written.
- **Scaffolding:** Claude generated the full project skeleton in one pass — the
  React front-end (pages, components, routing, styling) and the Flask back-end
  (models, config, API routes) — directly from the requirements checklist.
- **Design direction:** Claude proposed a specific visual identity (palette,
  typography pairing, and a recurring divider motif) tied to the restaurant's
  brief, rather than a generic template, and applied it consistently across pages.
- **Business logic:** The random-table-assignment and availability-check logic in
  `backend/app.py` was generated and reviewed against FR-7/FR-8/FR-9 to make sure
  edge cases (fully booked slots, invalid emails, missing fields) were handled.

## What worked well

- Feeding the SRS directly to the model kept the generated feature set closely
  aligned with the graded rubric (all 5 required pages, both forms, and the
  reservation/newsletter database effects).
- Generating front-end and back-end together in the same session kept the API
  contract (field names, response shapes) consistent between `api.js` and
  `app.py` without manual reconciliation.

## What required manual follow-up

- Environment-specific steps (installing PostgreSQL locally, creating the
  database, running `npm install`) still need to be run by hand — the assistant
  wrote the instructions but cannot execute them against a live database server.
- Placeholder photography (Unsplash URLs) should be swapped for the team's own
  royalty-free or AI-generated images before final submission.
