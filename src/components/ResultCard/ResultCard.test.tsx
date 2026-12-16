import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ResultCard } from './ResultCard';
import type { Trip } from '../../types';
import { axeViolations } from '../../test/axe';

const trip: Trip = {
  id: 't01',
  name: 'Tuscan Hill Towns',
  activity: 'cycling',
  region: 'Europe',
  country: 'Italy',
  days: 6,
  level: 3,
  priceUsd: 5400,
  nextDeparture: '2027-05-09',
  summary: 'Rolling roads between medieval hill towns.',
};

describe('ResultCard', () => {
  it('shows the trip name as a heading', () => {
    render(<ResultCard trip={trip} onSelect={() => {}} />);
    expect(screen.getByRole('heading', { name: 'Tuscan Hill Towns' })).toBeInTheDocument();
  });

  it('shows activity, country, length, level and a formatted price', () => {
    render(<ResultCard trip={trip} onSelect={() => {}} />);
    expect(screen.getByText('Cycling · Italy')).toBeInTheDocument();
    expect(screen.getByText('6 days · Level 3 of 5')).toBeInTheDocument();
    expect(screen.getByText('From $5,400')).toBeInTheDocument();
  });

  it('calls onSelect with the trip when "View details" is clicked', async () => {
    const onSelect = vi.fn();
    render(<ResultCard trip={trip} onSelect={onSelect} />);
    await userEvent.click(screen.getByRole('button', { name: /view details/i }));
    expect(onSelect).toHaveBeenCalledExactlyOnceWith(trip);
  });

  it('gives the button an accessible name that includes the trip', () => {
    render(<ResultCard trip={trip} onSelect={() => {}} />);
    expect(screen.getByRole('button', { name: 'View details for Tuscan Hill Towns' })).toBeInTheDocument();
  });

  it('does not select the trip when the card body is clicked', async () => {
    const onSelect = vi.fn();
    render(<ResultCard trip={trip} onSelect={onSelect} />);
    await userEvent.click(screen.getByRole('heading', { name: 'Tuscan Hill Towns' }));
    expect(onSelect).not.toHaveBeenCalled();
  });

  it('has no detectable accessibility violations', async () => {
    const { container } = render(<ResultCard trip={trip} onSelect={() => {}} />);
    expect(await axeViolations(container)).toEqual([]);
  });
});
