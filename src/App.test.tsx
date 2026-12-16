import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { App } from './App';
import type { Trip } from './types';
import { axeViolations } from './test/axe';

const trips: Trip[] = [
  {
    id: 'a',
    name: 'Tuscan Hill Towns',
    activity: 'cycling',
    region: 'Europe',
    country: 'Italy',
    days: 6,
    level: 3,
    priceUsd: 5400,
    nextDeparture: '2027-05-09',
    summary: 'Rolling roads between medieval hill towns.',
  },
  {
    id: 'b',
    name: 'Glacier High Trails',
    activity: 'hiking',
    region: 'North America',
    country: 'USA',
    days: 5,
    level: 4,
    priceUsd: 3900,
    nextDeparture: '2027-08-02',
    summary: 'Alpine lakes and ridge walks.',
  },
  {
    id: 'c',
    name: 'Japan Old Highway',
    activity: 'walking',
    region: 'Asia',
    country: 'Japan',
    days: 7,
    level: 2,
    priceUsd: 5600,
    nextDeparture: '2027-04-04',
    summary: 'Cedar forests and post towns.',
  },
];

function mockFetch(response: Partial<Response>) {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue(response));
}

describe('App', () => {
  beforeEach(() => {
    mockFetch({ ok: true, json: async () => trips });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('shows a loading message, then the trips', async () => {
    render(<App />);
    expect(screen.getByText('Loading trips…')).toBeInTheDocument();
    expect(await screen.findByText('3 trips')).toBeInTheDocument();
    expect(screen.getAllByRole('article')).toHaveLength(3);
  });

  it('narrows the results as the user searches', async () => {
    render(<App />);
    await screen.findByText('3 trips');
    await userEvent.type(screen.getByRole('searchbox', { name: 'Search trips' }), 'japan');
    expect(screen.getByText('1 trip')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Japan Old Highway' })).toBeInTheDocument();
  });

  it('narrows the results with a filter, and "Clear filters" restores them', async () => {
    render(<App />);
    await screen.findByText('3 trips');
    await userEvent.click(screen.getByRole('checkbox', { name: 'Hiking' }));
    expect(screen.getByText('1 trip')).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Clear filters' }));
    expect(screen.getByText('3 trips')).toBeInTheDocument();
  });

  it('says so when nothing matches', async () => {
    render(<App />);
    await screen.findByText('3 trips');
    await userEvent.type(screen.getByRole('searchbox'), 'atlantis');
    expect(screen.getByText('0 trips')).toBeInTheDocument();
    expect(screen.getByText('No trips match. Try removing a filter.')).toBeInTheDocument();
  });

  it('opens the details drawer for the chosen trip and closes it again', async () => {
    render(<App />);
    await screen.findByText('3 trips');
    await userEvent.click(screen.getByRole('button', { name: 'View details for Glacier High Trails' }));

    const drawer = screen.getByRole('dialog', { name: 'Glacier High Trails' });
    expect(within(drawer).getByText('Alpine lakes and ridge walks.')).toBeInTheDocument();

    await userEvent.click(within(drawer).getByRole('button', { name: 'Close' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('shows an alert when the trips request fails', async () => {
    mockFetch({ ok: false, status: 500 });
    render(<App />);
    expect(await screen.findByRole('alert')).toHaveTextContent('Trips request failed with status 500');
  });

  it('has no detectable accessibility violations once loaded', async () => {
    const { container } = render(<App />);
    await screen.findByText('3 trips');
    expect(await axeViolations(container)).toEqual([]);
  });
});
