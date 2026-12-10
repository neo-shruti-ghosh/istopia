import { describe, expect, it } from 'vitest';
import { addYears } from './addYears';

describe('addYears', () => {
  it('adds and subtracts years', () => {
    expect(addYears(new Date(2026, 5, 15), 2)).toEqual(new Date(2028, 5, 15));
    expect(addYears(new Date(2026, 5, 15), -1)).toEqual(new Date(2025, 5, 15));
  });
  it('clamps Feb 29 in non-leap years', () => {
    expect(addYears(new Date(2024, 1, 29), 1)).toEqual(new Date(2025, 1, 28));
    expect(addYears(new Date(2024, 1, 29), 4)).toEqual(new Date(2028, 1, 29));
  });
  it('supports UTC', () => {
    const date = new Date(Date.UTC(2024, 1, 29));
    expect(addYears(date, 1, { utc: true }).toISOString()).toBe('2025-02-28T00:00:00.000Z');
  });
  it('throws on non-integer years', () => {
    expect(() => addYears(new Date(), 1.5)).toThrow(RangeError);
  });
});
