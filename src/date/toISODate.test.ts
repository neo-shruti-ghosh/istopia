import { describe, expect, it } from 'vitest';
import { toISODate } from './toISODate';

describe('toISODate', () => {
  it('formats the local date', () => {
    expect(toISODate(new Date(2026, 11, 31, 22))).toBe('2026-12-31');
  });
  it('formats the UTC date', () => {
    expect(toISODate(new Date(2026, 11, 31, 22), { utc: true })).toBe('2027-01-01');
  });
  it('throws on invalid dates', () => {
    expect(() => toISODate(new Date(NaN))).toThrow(RangeError);
  });
});
