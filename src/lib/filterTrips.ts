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
  void filters;
  return trips;
}
