import type { Trip } from '../../types';

export interface ResultCardProps {
  trip: Trip;
  onSelect: (trip: Trip) => void;
}

/**
 * One search result.
 * - <article> with the trip name as a heading
 * - Show activity, country, days, level and price (format with Intl.NumberFormat)
 * - A "View details" <button> calls onSelect; the card itself is not a click target
 */
export function ResultCard({ trip, onSelect }: ResultCardProps) {
  return (
    <article>
      <h3>{trip.name}</h3>
      <button type="button" onClick={() => onSelect(trip)}>
        View details
      </button>
    </article>
  );
}
