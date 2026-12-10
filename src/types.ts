export type Activity = 'cycling' | 'hiking' | 'walking';

export interface Trip {
  id: string;
  name: string;
  activity: Activity;
  region: string;
  country: string;
  days: number;
  /** 1 = easy, 5 = very challenging */
  level: 1 | 2 | 3 | 4 | 5;
  priceUsd: number;
  /** ISO date, e.g. "2027-05-14" */
  nextDeparture: string;
  summary: string;
}

export interface TripFilters {
  query: string;
  activities: Activity[];
  regions: string[];
  /** null = no price limit */
  maxPrice: number | null;
}

export const emptyFilters: TripFilters = {
  query: '',
  activities: [],
  regions: [],
  maxPrice: null,
};
