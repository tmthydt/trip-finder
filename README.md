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
  lib/format.ts         Price, date and label formatting (Intl)
  components/           One folder per component: .tsx, .css, .test.tsx
                        (SearchBox, FilterPanel, ResultCard, TripDetails, Modal)
  styles/tokens.css     Design tokens (color, type, spacing)
  test/                 Test setup and the axe accessibility helper
public/data/trips.json  Sample data (fictional trips)
```