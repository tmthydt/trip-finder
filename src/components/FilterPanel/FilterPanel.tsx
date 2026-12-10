import type { Activity, TripFilters } from '../../types';

export interface FilterPanelProps {
  filters: TripFilters;
  onChange: (next: TripFilters) => void;
  /** Options to show, derived from the loaded trips */
  activityOptions: Activity[];
  regionOptions: string[];
}

/**
 * Filter controls for the trip list.
 * - One <fieldset> + <legend> per group (Activity, Region), checkboxes inside
 * - A max-price control (select or number input) with a label
 * - A "Clear filters" button that resets to emptyFilters
 * - Every change calls onChange with a NEW filters object (no mutation)
 */
export function FilterPanel(props: FilterPanelProps) {
  void props;
  return null;
}
