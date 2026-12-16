import { describe, expect, it } from 'vitest';
import { filterTrips } from './filterTrips';
import { emptyFilters, type Trip } from '../types';

const trip = (overrides: Partial<Trip>): Trip => ({
  id: 'x',
  name: 'Test Trip',
  activity: 'cycling',
  region: 'Europe',
  country: 'Italy',
  days: 6,
  level: 3,
  priceUsd: 4000,
  nextDeparture: '2027-05-01',
  summary: '',
  ...overrides,
});

const trips: Trip[] = [
  trip({ id: 'a', name: 'Tuscany Hills', activity: 'cycling', region: 'Europe', country: 'Italy', priceUsd: 5200 }),
  trip({ id: 'b', name: 'Glacier Trails', activity: 'hiking', region: 'North America', country: 'USA', priceUsd: 3100 }),
  trip({ id: 'c', name: 'Coastal Walk', activity: 'walking', region: 'Europe', country: 'Portugal', priceUsd: 2800 }),
  trip({ id: 'd', name: 'Andes Ride', activity: 'cycling', region: 'South America', country: 'Peru', priceUsd: 6100 }),
];

const ids = (result: Trip[]) => result.map((t) => t.id);

describe('filterTrips', () => {
  it('returns every trip when no filters are set', () => {
    expect(ids(filterTrips(trips, emptyFilters))).toEqual(['a', 'b', 'c', 'd']);
  });

  it('matches the query against name, case-insensitively', () => {
    expect(ids(filterTrips(trips, { ...emptyFilters, query: 'tuscany' }))).toEqual(['a']);
  });

  it('matches the query against country and region, ignoring surrounding spaces', () => {
    expect(ids(filterTrips(trips, { ...emptyFilters, query: '  peru ' }))).toEqual(['d']);
    expect(ids(filterTrips(trips, { ...emptyFilters, query: 'europe' }))).toEqual(['a', 'c']);
  });

  it('keeps trips matching any selected activity', () => {
    const result = filterTrips(trips, { ...emptyFilters, activities: ['hiking', 'walking'] });
    expect(ids(result)).toEqual(['b', 'c']);
  });

  it('keeps trips matching any selected region', () => {
    const result = filterTrips(trips, { ...emptyFilters, regions: ['South America'] });
    expect(ids(result)).toEqual(['d']);
  });

  it('treats maxPrice as inclusive', () => {
    expect(ids(filterTrips(trips, { ...emptyFilters, maxPrice: 3100 }))).toEqual(['b', 'c']);
  });

  it('combines different filters with AND', () => {
    const result = filterTrips(trips, {
      ...emptyFilters,
      activities: ['cycling'],
      regions: ['Europe'],
    });
    expect(ids(result)).toEqual(['a']);
  });

  it('treats a max price of 0 as a real limit, not "no limit"', () => {
    expect(filterTrips(trips, { ...emptyFilters, maxPrice: 0 })).toEqual([]);
  });

  it('returns an empty list when the query matches nothing', () => {
    expect(filterTrips(trips, { ...emptyFilters, query: 'atlantis' })).toEqual([]);
  });

  it('does not mutate the input array', () => {
    const copy = [...trips];
    filterTrips(trips, { ...emptyFilters, query: 'andes' });
    expect(trips).toEqual(copy);
  });
});
