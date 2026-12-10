import { describe, expect, it } from 'vitest';
import { inRange } from './inRange';

describe('inRange', () => {
  it('includes start and excludes end', () => {
    expect(inRange(0, 0, 5)).toBe(true);
    expect(inRange(4.999, 0, 5)).toBe(true);
    expect(inRange(5, 0, 5)).toBe(false);
    expect(inRange(-1, 0, 5)).toBe(false);
  });
  it('swaps reversed bounds', () => {
    expect(inRange(-2, 0, -5)).toBe(true);
    expect(inRange(0, 0, -5)).toBe(false);
  });
  it('returns false for empty ranges and NaN', () => {
    expect(inRange(1, 1, 1)).toBe(false);
    expect(inRange(NaN, 0, 5)).toBe(false);
    expect(inRange(1, NaN, 5)).toBe(false);
  });
});
