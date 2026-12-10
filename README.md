# Trip Search UI

A faceted trip-search interface built with React and TypeScript: a typed, reusable component set, a REST data layer, unit and component tests, automated accessibility checks, CI on every push, and deployment to Azure Static Web Apps.

**Live:** [add link] · **CI:** [add badge]

## Run it

```bash
npm install
npm run dev        # local dev server
npm test           # unit + component + accessibility tests
npm run typecheck
npm run build
```

## Structure

```
src/
  api/trips.ts          REST client (swap the base URL with VITE_API_URL)
  hooks/useTrips.ts     Loading / error / ready state as a typed union
  lib/filterTrips.ts    Pure filtering logic, test-driven
  components/           One folder per component: .tsx, .css, .test.tsx
  styles/tokens.css     Design tokens (color, type, spacing)
  test/                 Test setup and the axe accessibility helper
public/data/trips.json  Sample data (fictional trips)
```

## Decisions

Write 2–3 sentences for each before you share this repo. Interviewers read this section.

- **Native `<dialog>` for the modal and drawer:** [why: focus trap, Escape, inert background for free]
- **Filtering as a pure function:** [why: testable without rendering, reusable on a server]
- **Discriminated union for request state:** [what bug it prevents]
- **Tokens instead of raw CSS values:** [how this becomes a design system]
- **Accessibility:** [labels, fieldsets, aria-live result count, axe in CI, what axe can't catch]
- **What I would do next:** [server-side search, URL state, virtualized list, E2E tests with Playwright]
