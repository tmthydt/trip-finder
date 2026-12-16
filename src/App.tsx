import { useMemo, useState } from 'react';
import { useTrips } from './hooks/useTrips';
import { filterTrips } from './lib/filterTrips';
import { emptyFilters, type Activity, type Trip, type TripFilters } from './types';
import { SearchBox } from './components/SearchBox/SearchBox';
import { FilterPanel } from './components/FilterPanel/FilterPanel';
import { ResultCard } from './components/ResultCard/ResultCard';
import { Modal } from './components/Modal/Modal';
import { TripDetails } from './components/TripDetails/TripDetails';

export function App() {
  const tripsState = useTrips();
  const [filters, setFilters] = useState<TripFilters>(emptyFilters);
  const [selected, setSelected] = useState<Trip | null>(null);

  const allTrips = tripsState.status === 'ready' ? tripsState.trips : [];

  // Derived data: recomputed only when its inputs change.
  const results = useMemo(() => filterTrips(allTrips, filters), [allTrips, filters]);
  const activityOptions = useMemo(
    () => [...new Set(allTrips.map((t) => t.activity))].sort() as Activity[],
    [allTrips],
  );
  const regionOptions = useMemo(() => [...new Set(allTrips.map((t) => t.region))].sort(), [allTrips]);

  return (
    <div className="layout">
      <header className="layout__header">
        <h1>Trip Search</h1>
        <SearchBox value={filters.query} onChange={(query) => setFilters({ ...filters, query })} />
      </header>

      <aside className="layout__filters" aria-label="Filters">
        <FilterPanel
          filters={filters}
          onChange={setFilters}
          activityOptions={activityOptions}
          regionOptions={regionOptions}
        />
      </aside>

      <main className="layout__results">
        {tripsState.status === 'loading' && <p>Loading trips…</p>}
        {tripsState.status === 'error' && <p role="alert">Could not load trips: {tripsState.error}</p>}
        {tripsState.status === 'ready' && (
          <>
            {/* aria-live announces the new count to screen readers as filters change */}
            <p aria-live="polite">
              {results.length} {results.length === 1 ? 'trip' : 'trips'}
            </p>
            {results.length === 0 ? (
              <p>No trips match. Try removing a filter.</p>
            ) : (
              <ul className="results">
                {results.map((trip) => (
                  <li key={trip.id}>
                    <ResultCard trip={trip} onSelect={setSelected} />
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </main>

      <Modal
        open={selected !== null}
        onClose={() => setSelected(null)}
        title={selected?.name ?? ''}
        variant="drawer"
      >
        {selected && <TripDetails trip={selected} />}
      </Modal>
    </div>
  );
}
