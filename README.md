# Trip Search UI

A faceted trip-search interface built with React and TypeScript: a typed, reusable component set, a REST data layer, unit and component tests, automated accessibility checks, CI on every push, and deployment to Azure Static Web Apps.

**Live:** [\[Web App\]](https://delightful-beach-093e8df10.8.azurestaticapps.net/) · **CI:** [![CI](https://github.com/tmthydt/trip-finder/actions/workflows/ci.yml/badge.svg)](https://github.com/tmthydt/trip-finder/actions/workflows/ci.yml)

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
  lib/format.ts         Price, date and label formatting (Intl)
  components/           One folder per component: .tsx, .css, .test.tsx
                        (SearchBox, FilterPanel, ResultCard, TripDetails, Modal)
  styles/tokens.css     Design tokens (color, type, spacing)
  test/                 Test setup and the axe accessibility helper
public/data/trips.json  Sample data (fictional trips)
```

## Decisions

Write 2–3 sentences for each before you share this repo. Interviewers read this section.

- **Native `<dialog>` for the modal and drawer:** showModal() gives an inert background, keeps focus out of the page behind, and fires cancel on Escape. That's less custom JavaScript than a hand-built modal. React only syncs the open prop.
- **Filtering as a pure function:** filterTrips(trips, filters) has no React or DOM in it. It's tested without rendering, and the result is derived with useMemo instead of being stored in state.
- **Discriminated union for request state:** TripsState is loading, error or ready. You can't read trips before it's ready, or end up loading and errored at once.
- **Tokens instead of raw CSS values:** colors, spacing and type are CSS variables in tokens.css, so a theme change happens in one place.
- **Accessibility:** visible labels, fieldsets with legends, an aria-live result count, and unique button names. axe runs in the tests, and so in CI. It can't check color contrast in jsdom, or judge whether keyboard order and screen reader wording make sense.
- **Next:** server-side search, filters in the URL, a virtualized list, Playwright end-to-end tests.