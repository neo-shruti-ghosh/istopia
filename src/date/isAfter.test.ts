import { describe, expect, it } from 'vitest';
import { isAfter } from './isAfter';

describe('isAfter', () => {
  it('compares instants strictly', () => {
    expect(isAfter(new Date(2026, 0, 2), new Date(2026, 0, 1))).toBe(true);
    expect(isAfter(new Date(2026, 0, 1), new Date(2026, 0, 2))).toBe(false);
    expect(isAfter(new Date(0), new Date(0))).toBe(false);
  });
  it('returns false for invalid dates', () => {
    expect(isAfter(new Date(), new Date(NaN))).toBe(false);
  });
});
