import { describe, expect, it } from 'vitest';
import { isWeekend } from './isWeekend';

describe('isWeekend', () => {
  it('detects Saturdays and Sundays', () => {
    expect(isWeekend(new Date(2026, 11, 12))).toBe(true);
    expect(isWeekend(new Date(2026, 11, 13))).toBe(true);
  });
  it('rejects weekdays', () => {
    expect(isWeekend(new Date(2026, 11, 11))).toBe(false);
    expect(isWeekend(new Date(2026, 11, 14))).toBe(false);
  });
  it('supports UTC', () => {
    const fridayNight = new Date(2026, 11, 11, 22); // Saturday 03:00 UTC
    expect(isWeekend(fridayNight)).toBe(false);
    expect(isWeekend(fridayNight, { utc: true })).toBe(true);
  });
  it('returns false for invalid dates', () => {
    expect(isWeekend(new Date(NaN))).toBe(false);
  });
});
