import { describe, expect, it } from 'vitest';
import { isSameDay } from './isSameDay';

describe('isSameDay', () => {
  it('ignores time of day', () => {
    expect(isSameDay(new Date(2026, 0, 1, 0, 0), new Date(2026, 0, 1, 23, 59))).toBe(true);
  });
  it('rejects different days, months, and years', () => {
    expect(isSameDay(new Date(2026, 0, 1), new Date(2026, 0, 2))).toBe(false);
    expect(isSameDay(new Date(2026, 0, 1), new Date(2026, 1, 1))).toBe(false);
    expect(isSameDay(new Date(2026, 0, 1), new Date(2025, 0, 1))).toBe(false);
  });
  it('supports UTC', () => {
    const a = new Date(Date.UTC(2026, 0, 2, 1)); // Jan 1, 20:00 local
    const b = new Date(2026, 0, 1, 10); // Jan 1, 15:00 UTC
    expect(isSameDay(a, b)).toBe(true);
    expect(isSameDay(a, b, { utc: true })).toBe(false);
  });
  it('returns false for invalid dates', () => {
    expect(isSameDay(new Date(NaN), new Date(NaN))).toBe(false);
  });
});
