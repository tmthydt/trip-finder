import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { TripDetails } from './TripDetails';
import type { Trip } from '../../types';
import { axeViolations } from '../../test/axe';

const trip: Trip = {
  id: 't02',
  name: 'Dolomites Ridgelines',
  activity: 'hiking',
  region: 'Europe',
  country: 'Italy',
  days: 7,
  level: 4,
  priceUsd: 6100,
  nextDeparture: '2027-07-11',
  summary: 'Hut-to-hut hiking beneath limestone spires.',
};

describe('TripDetails', () => {
  it('shows the summary', () => {
    render(<TripDetails trip={trip} />);
    expect(screen.getByText('Hut-to-hut hiking beneath limestone spires.')).toBeInTheDocument();
  });

  it('pairs each fact label with its value', () => {
    render(<TripDetails trip={trip} />);
    const value = (label: string) => screen.getByText(label).nextElementSibling;
    expect(value('Activity')).toHaveTextContent('Hiking');
    expect(value('Where')).toHaveTextContent('Italy, Europe');
    expect(value('Length')).toHaveTextContent('7 days');
    expect(value('Difficulty')).toHaveTextContent('Level 4 of 5');
    expect(value('Next departure')).toHaveTextContent('July 11, 2027');
    expect(value('Price')).toHaveTextContent('From $6,100');
  });

  it('has no detectable accessibility violations', async () => {
    const { container } = render(<TripDetails trip={trip} />);
    expect(await axeViolations(container)).toEqual([]);
  });
});
