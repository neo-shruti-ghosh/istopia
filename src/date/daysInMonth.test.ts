import { describe, expect, it } from 'vitest';
import { daysInMonth } from './daysInMonth';

describe('daysInMonth', () => {
  it('returns the month length', () => {
    expect(daysInMonth(new Date(2026, 1, 10))).toBe(28);
    expect(daysInMonth(new Date(2024, 1, 1))).toBe(29);
    expect(daysInMonth(new Date(2026, 3, 1))).toBe(30);
    expect(daysInMonth(new Date(2026, 11, 31))).toBe(31);
  });
  it('supports UTC', () => {
    const date = new Date(2026, 0, 31, 22); // Feb 1 in UTC
    expect(daysInMonth(date)).toBe(31);
    expect(daysInMonth(date, { utc: true })).toBe(28);
  });
  it('returns NaN for invalid dates', () => {
    expect(daysInMonth(new Date(NaN))).toBeNaN();
  });
});
