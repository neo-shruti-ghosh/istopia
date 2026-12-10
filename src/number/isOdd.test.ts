import { describe, expect, it } from 'vitest';
import { isOdd } from './isOdd';

describe('isOdd', () => {
  it('accepts odd integers, including negatives', () => {
    [1, -1, 3, -7].forEach((n) => expect(isOdd(n)).toBe(true));
  });
  it('rejects even integers and non-integers', () => {
    [0, 2, -4, 1.5, NaN, Infinity].forEach((n) => expect(isOdd(n)).toBe(false));
  });
});
