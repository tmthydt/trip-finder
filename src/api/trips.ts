import type { Trip } from '../types';

const baseUrl = import.meta.env.VITE_API_URL ?? '';

/**
 * Loads all trips. Today this reads static JSON from /public/data;
 * in the follow-on project it points at an Azure Functions API via VITE_API_URL.
 */
export async function fetchTrips(signal?: AbortSignal): Promise<Trip[]> {
  const res = await fetch(`${baseUrl}/data/trips.json`, { signal });
  if (!res.ok) {
    throw new Error(`Trips request failed with status ${res.status}`);
  }
  return (await res.json()) as Trip[];
}
