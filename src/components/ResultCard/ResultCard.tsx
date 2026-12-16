import type { Trip } from '../../types';
import { capitalize, formatUsd } from '../../lib/format';
import './ResultCard.css';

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
    <article className="result-card">
      {/* h2: the page's h1 is the title, and each result is a top-level section of <main>. */}
      <h2 className="result-card__name">{trip.name}</h2>
      <p className="result-card__meta">
        {capitalize(trip.activity)} · {trip.country}
      </p>
      <p className="result-card__meta">
        {trip.days} days · Level {trip.level} of 5
      </p>
      <p className="result-card__price">From {formatUsd(trip.priceUsd)}</p>
      <button type="button" className="result-card__button" onClick={() => onSelect(trip)}>
        View details
        {/* Visually hidden, so every "View details" button has a unique name for screen readers. */}
        <span className="visually-hidden"> for {trip.name}</span>
      </button>
    </article>
  );
}
