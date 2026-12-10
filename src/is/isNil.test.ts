import { describe, expect, it } from 'vitest';
import { isNil } from './isNil';

describe('isNil', () => {
  it('accepts null and undefined', () => {
    expect(isNil(null)).toBe(true);
    expect(isNil(undefined)).toBe(true);
  });
  it('rejects other falsy values', () => {
    [0, '', false, NaN].forEach((v) => expect(isNil(v)).toBe(false));
  });
});
