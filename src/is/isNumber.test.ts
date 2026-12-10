import { describe, expect, it } from 'vitest';
import { isNumber } from './isNumber';

describe('isNumber', () => {
  it('accepts finite and infinite numbers', () => {
    [0, -0, 1.5, -3, Infinity, -Infinity].forEach((v) => expect(isNumber(v)).toBe(true));
  });
  it('rejects NaN and non-numbers', () => {
    [NaN, '1', 1n, null, undefined, new Number(1)].forEach((v) => expect(isNumber(v)).toBe(false));
  });
});
