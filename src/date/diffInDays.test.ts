import { describe, expect, it } from 'vitest';
import { diffInDays } from './diffInDays';

describe('diffInDays', () => {
  it('counts calendar days, ignoring time of day', () => {
    expect(diffInDays(new Date(2026, 0, 11), new Date(2026, 0, 1))).toBe(10);
    expect(diffInDays(new Date(2026, 0, 2, 0, 1), new Date(2026, 0, 1, 23, 59))).toBe(1);
    expect(diffInDays(new Date(2026, 0, 1, 23), new Date(2026, 0, 1, 1))).toBe(0);
  });
  it('is negative when end is before start', () => {
    expect(diffInDays(new Date(2026, 0, 1), new Date(2026, 0, 11))).toBe(-10);
  });
  it('returns whole days across DST and years', () => {
    expect(diffInDays(new Date(2026, 2, 9), new Date(2026, 2, 8))).toBe(1);
    expect(diffInDays(new Date(2027, 0, 1), new Date(2026, 0, 1))).toBe(365);
  });
  it('supports UTC', () => {
    const end = new Date(Date.UTC(2026, 0, 2, 1)); // Jan 1, 20:00 local
    const start = new Date(Date.UTC(2026, 0, 1, 23)); // Jan 1, 18:00 local
    expect(diffInDays(end, start)).toBe(0);
    expect(diffInDays(end, start, { utc: true })).toBe(1);
  });
  it('returns NaN for invalid dates', () => {
    expect(diffInDays(new Date(NaN), new Date())).toBeNaN();
  });
});
