import { useEffect, useState } from 'react';
import { fetchTrips } from '../api/trips';
import type { Trip } from '../types';

/**
 * A discriminated union: TypeScript only lets you read `trips` when
 * status is 'ready', and `error` when status is 'error'.
 */
export type TripsState =
  | { status: 'loading' }
  | { status: 'error'; error: string }
  | { status: 'ready'; trips: Trip[] };

export function useTrips(): TripsState {
  const [state, setState] = useState<TripsState>({ status: 'loading' });

  useEffect(() => {
    // Cancel the request if the component unmounts before it finishes.
    const controller = new AbortController();

    fetchTrips(controller.signal)
      .then((trips) => setState({ status: 'ready', trips }))
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;
        const message = err instanceof Error ? err.message : 'Unknown error';
        setState({ status: 'error', error: message });
      });

    return () => controller.abort();
  }, []);

  return state;
}
