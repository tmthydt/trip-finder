import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { FilterPanel } from './FilterPanel';
import { emptyFilters, type TripFilters } from '../../types';
import { axeViolations } from '../../test/axe';

const activityOptions = ['cycling', 'hiking'] as const;
const regionOptions = ['Europe', 'Asia'];

function setup(filters: TripFilters = emptyFilters) {
  const onChange = vi.fn();
  const view = render(
    <FilterPanel
      filters={filters}
      onChange={onChange}
      activityOptions={[...activityOptions]}
      regionOptions={regionOptions}
    />,
  );
  return { onChange, ...view };
}

describe('FilterPanel', () => {
  it('groups the checkboxes in labelled fieldsets', () => {
    setup();
    const activity = screen.getByRole('group', { name: 'Activity' });
    const region = screen.getByRole('group', { name: 'Region' });
    expect(activity).toContainElement(screen.getByRole('checkbox', { name: 'Cycling' }));
    expect(region).toContainElement(screen.getByRole('checkbox', { name: 'Europe' }));
  });

  it('reflects the current filters', () => {
    setup({ ...emptyFilters, activities: ['hiking'], regions: ['Asia'], maxPrice: 4000 });
    expect(screen.getByRole('checkbox', { name: 'Hiking' })).toBeChecked();
    expect(screen.getByRole('checkbox', { name: 'Cycling' })).not.toBeChecked();
    expect(screen.getByRole('checkbox', { name: 'Asia' })).toBeChecked();
    expect(screen.getByRole('combobox', { name: 'Max price' })).toHaveValue('4000');
  });

  it('adds an activity with a new filters object', async () => {
    const { onChange } = setup();
    await userEvent.click(screen.getByRole('checkbox', { name: 'Cycling' }));
    expect(onChange).toHaveBeenCalledWith({ ...emptyFilters, activities: ['cycling'] });
    expect(emptyFilters.activities).toEqual([]);
  });

  it('removes an activity that was already selected', async () => {
    const { onChange } = setup({ ...emptyFilters, activities: ['cycling', 'hiking'] });
    await userEvent.click(screen.getByRole('checkbox', { name: 'Cycling' }));
    expect(onChange).toHaveBeenCalledWith({ ...emptyFilters, activities: ['hiking'] });
  });

  it('toggles a region', async () => {
    const { onChange } = setup();
    await userEvent.click(screen.getByRole('checkbox', { name: 'Europe' }));
    expect(onChange).toHaveBeenCalledWith({ ...emptyFilters, regions: ['Europe'] });
  });

  it('sets and clears the max price', async () => {
    const { onChange } = setup({ ...emptyFilters, maxPrice: 4000 });
    const select = screen.getByRole('combobox', { name: 'Max price' });

    await userEvent.selectOptions(select, 'Up to $5,000');
    expect(onChange).toHaveBeenLastCalledWith({ ...emptyFilters, maxPrice: 5000 });

    await userEvent.selectOptions(select, 'Any price');
    expect(onChange).toHaveBeenLastCalledWith({ ...emptyFilters, maxPrice: null });
  });

  it('resets everything with "Clear filters"', async () => {
    const { onChange } = setup({ query: 'peru', activities: ['hiking'], regions: ['Asia'], maxPrice: 3000 });
    await userEvent.click(screen.getByRole('button', { name: 'Clear filters' }));
    expect(onChange).toHaveBeenCalledWith(emptyFilters);
  });

  it('has no detectable accessibility violations', async () => {
    const { container } = setup();
    expect(await axeViolations(container)).toEqual([]);
  });
});
