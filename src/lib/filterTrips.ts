import type { Trip, TripFilters } from '../types';

/**
 * Returns the trips that match every active filter.
 *
 * Rules:
 * - query: case-insensitive match on name, country or region; trim spaces
 * - activities: trip matches ANY selected activity (empty = all)
 * - regions: trip matches ANY selected region (empty = all)
 * - maxPrice: priceUsd <= maxPrice (null = no limit)
 * - different filters combine with AND
 * - never mutate the input array
 */
export function filterTrips(trips: Trip[], filters: TripFilters): Trip[] {
  const query = filters.query.trim().toLowerCase();

  // Array.prototype.filter returns a new array, so the input is never mutated.
  return trips.filter((trip) => {
    if (query && !matchesQuery(trip, query)) return false;
    if (filters.activities.length > 0 && !filters.activities.includes(trip.activity)) return false;
    if (filters.regions.length > 0 && !filters.regions.includes(trip.region)) return false;
    // `!== null`, not a truthiness check: a max price of 0 is a real limit.
    if (filters.maxPrice !== null && trip.priceUsd > filters.maxPrice) return false;
    return true;
  });
}

function matchesQuery(trip: Trip, query: string): boolean {
  return [trip.name, trip.country, trip.region].some((field) => field.toLowerCase().includes(query));
}
