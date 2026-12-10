import { describe, expect, it } from 'vitest';
import { fromParts, getParts, monthLength } from './parts';

describe('date parts', () => {
  it('runs tests in America/New_York (set in vitest.config.ts)', () => {
    expect(new Date(2026, 0, 1).getTimezoneOffset()).toBe(300);
    expect(new Date(2026, 6, 1).getTimezoneOffset()).toBe(240);
  });
  it('round-trips local and UTC parts', () => {
    const date = new Date(Date.UTC(2026, 0, 1, 2, 3, 4, 5));
    expect(getParts(date, true)).toEqual({
      year: 2026,
      month: 0,
      day: 1,
      hours: 2,
      minutes: 3,
      seconds: 4,
      milliseconds: 5,
    });
    expect(getParts(date, false)).toMatchObject({ year: 2025, month: 11, day: 31, hours: 21 });
    expect(fromParts(getParts(date, true), true)).toEqual(date);
    expect(fromParts(getParts(date, false), false)).toEqual(date);
  });
  it('does not map years 0-99 to the 1900s', () => {
    const parts = { year: 50, month: 0, day: 1, hours: 0, minutes: 0, seconds: 0, milliseconds: 0 };
    expect(fromParts(parts, false).getFullYear()).toBe(50);
    expect(fromParts(parts, true).getUTCFullYear()).toBe(50);
  });
  it('computes month lengths', () => {
    expect(monthLength(2026, 1)).toBe(28);
    expect(monthLength(2024, 1)).toBe(29);
    expect(monthLength(2026, 11)).toBe(31);
    expect(monthLength(NaN, 0)).toBeNaN();
  });
});
