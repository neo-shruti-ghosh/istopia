import { describe, expect, it } from 'vitest';
import { isLeapYear } from './isLeapYear';

describe('isLeapYear', () => {
  it('applies the Gregorian rules to year numbers', () => {
    expect(isLeapYear(2024)).toBe(true);
    expect(isLeapYear(2023)).toBe(false);
    expect(isLeapYear(1900)).toBe(false);
    expect(isLeapYear(2000)).toBe(true);
  });
  it('rejects non-integers', () => {
    expect(isLeapYear(2024.5)).toBe(false);
    expect(isLeapYear(NaN)).toBe(false);
  });
  it('accepts dates, in local time or UTC', () => {
    expect(isLeapYear(new Date(2024, 5, 1))).toBe(true);
    const newYearsEve = new Date(2024, 11, 31, 22); // 2025 in UTC
    expect(isLeapYear(newYearsEve)).toBe(true);
    expect(isLeapYear(newYearsEve, { utc: true })).toBe(false);
    expect(isLeapYear(new Date(NaN))).toBe(false);
  });
});
