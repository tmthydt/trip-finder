import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SearchBox } from './SearchBox';
import { axeViolations } from '../../test/axe';

describe('SearchBox', () => {
  it('renders a search input with a visible label', () => {
    render(<SearchBox value="" onChange={() => {}} />);
    const input = screen.getByRole('searchbox', { name: 'Search trips' });
    expect(input).toBeInTheDocument();
  });

  it('accepts a custom label', () => {
    render(<SearchBox value="" onChange={() => {}} label="Find a trip" />);
    expect(screen.getByRole('searchbox', { name: 'Find a trip' })).toBeInTheDocument();
  });

  it('shows the current value', () => {
    render(<SearchBox value="italy" onChange={() => {}} />);
    expect(screen.getByRole('searchbox')).toHaveValue('italy');
  });

  it('reports typed text through onChange', async () => {
    const onChange = vi.fn();
    function Harness() {
      const [value, setValue] = useState('');
      return (
        <SearchBox
          value={value}
          onChange={(next) => {
            setValue(next);
            onChange(next);
          }}
        />
      );
    }
    render(<Harness />);
    await userEvent.type(screen.getByRole('searchbox'), 'peru');
    expect(onChange).toHaveBeenLastCalledWith('peru');
  });

  it('has no detectable accessibility violations', async () => {
    const { container } = render(<SearchBox value="" onChange={() => {}} />);
    expect(await axeViolations(container)).toEqual([]);
  });
});
