import { describe, expect, it } from 'vitest';
import { capitalize, formatDate, formatUsd } from './format';

describe('format helpers', () => {
  it('formats whole-dollar prices', () => {
    expect(formatUsd(5400)).toBe('$5,400');
  });

  it('formats an ISO date without shifting the day', () => {
    expect(formatDate('2027-05-09')).toBe('May 9, 2027');
  });

  it('capitalizes the first letter only', () => {
    expect(capitalize('cycling')).toBe('Cycling');
  });
});
