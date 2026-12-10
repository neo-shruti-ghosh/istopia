import { describe, expect, it } from 'vitest';
import { isEven } from './isEven';

describe('isEven', () => {
  it('accepts even integers', () => {
    [0, -0, 2, -4, 1e20].forEach((n) => expect(isEven(n)).toBe(true));
  });
  it('rejects odd integers and non-integers', () => {
    [1, -3, 2.5, NaN, Infinity, -Infinity].forEach((n) => expect(isEven(n)).toBe(false));
  });
});
