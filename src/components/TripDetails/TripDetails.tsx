import type { Trip } from '../../types';
import { capitalize, formatDate, formatUsd } from '../../lib/format';
import './TripDetails.css';

export interface TripDetailsProps {
  trip: Trip;
}

/**
 * Body of the trip drawer. The drawer (Modal) already supplies the title,
 * so this renders the summary and a description list of the trip's facts.
 */
export function TripDetails({ trip }: TripDetailsProps) {
  return (
    <div className="trip-details">
      <p className="trip-details__summary">{trip.summary}</p>
      <dl className="trip-details__facts">
        <div>
          <dt>Activity</dt>
          <dd>{capitalize(trip.activity)}</dd>
        </div>
        <div>
          <dt>Where</dt>
          <dd>
            {trip.country}, {trip.region}
          </dd>
        </div>
        <div>
          <dt>Length</dt>
          <dd>{trip.days} days</dd>
        </div>
        <div>
          <dt>Difficulty</dt>
          <dd>Level {trip.level} of 5</dd>
        </div>
        <div>
          <dt>Next departure</dt>
          <dd>{formatDate(trip.nextDeparture)}</dd>
        </div>
        <div>
          <dt>Price</dt>
          <dd>From {formatUsd(trip.priceUsd)}</dd>
        </div>
      </dl>
    </div>
  );
}
