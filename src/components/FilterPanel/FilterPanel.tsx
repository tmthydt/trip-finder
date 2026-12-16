import { useId } from 'react';
import { emptyFilters, type Activity, type TripFilters } from '../../types';
import { capitalize, formatUsd } from '../../lib/format';
import './FilterPanel.css';

export interface FilterPanelProps {
  filters: TripFilters;
  onChange: (next: TripFilters) => void;
  /** Options to show, derived from the loaded trips */
  activityOptions: Activity[];
  regionOptions: string[];
}

const PRICE_STEPS = [3000, 4000, 5000, 6000, 7000];

/** Add `item` if it is missing, remove it if present. Returns a new array. */
function toggle<T>(list: T[], item: T): T[] {
  return list.includes(item) ? list.filter((x) => x !== item) : [...list, item];
}

/**
 * Filter controls for the trip list.
 * - One <fieldset> + <legend> per group (Activity, Region), checkboxes inside
 * - A max-price control (select or number input) with a label
 * - A "Clear filters" button that resets to emptyFilters
 * - Every change calls onChange with a NEW filters object (no mutation)
 */
export function FilterPanel({ filters, onChange, activityOptions, regionOptions }: FilterPanelProps) {
  const priceId = useId();

  return (
    <form className="filter-panel" onSubmit={(event) => event.preventDefault()}>
      <fieldset className="filter-panel__group">
        <legend>Activity</legend>
        {activityOptions.map((activity) => (
          <label key={activity} className="filter-panel__option">
            <input
              type="checkbox"
              checked={filters.activities.includes(activity)}
              onChange={() => onChange({ ...filters, activities: toggle(filters.activities, activity) })}
            />
            {capitalize(activity)}
          </label>
        ))}
      </fieldset>

      <fieldset className="filter-panel__group">
        <legend>Region</legend>
        {regionOptions.map((region) => (
          <label key={region} className="filter-panel__option">
            <input
              type="checkbox"
              checked={filters.regions.includes(region)}
              onChange={() => onChange({ ...filters, regions: toggle(filters.regions, region) })}
            />
            {region}
          </label>
        ))}
      </fieldset>

      <div className="filter-panel__group">
        <label htmlFor={priceId} className="filter-panel__label">
          Max price
        </label>
        <select
          id={priceId}
          className="filter-panel__select"
          value={filters.maxPrice === null ? '' : String(filters.maxPrice)}
          onChange={(event) =>
            onChange({ ...filters, maxPrice: event.target.value === '' ? null : Number(event.target.value) })
          }
        >
          <option value="">Any price</option>
          {PRICE_STEPS.map((step) => (
            <option key={step} value={step}>
              Up to {formatUsd(step)}
            </option>
          ))}
        </select>
      </div>

      <button type="button" className="filter-panel__clear" onClick={() => onChange(emptyFilters)}>
        Clear filters
      </button>
    </form>
  );
}
