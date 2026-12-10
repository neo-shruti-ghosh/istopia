import { describe, expect, it } from 'vitest';
import { isBefore } from './isBefore';

describe('isBefore', () => {
  it('compares instants strictly', () => {
    expect(isBefore(new Date(2026, 0, 1), new Date(2026, 0, 2))).toBe(true);
    expect(isBefore(new Date(2026, 0, 2), new Date(2026, 0, 1))).toBe(false);
    expect(isBefore(new Date(0), new Date(0))).toBe(false);
  });
  it('returns false for invalid dates', () => {
    expect(isBefore(new Date(NaN), new Date())).toBe(false);
  });
});
