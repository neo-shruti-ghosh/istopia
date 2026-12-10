import { describe, expect, it } from 'vitest';
import { isUndefined } from './isUndefined';

describe('isUndefined', () => {
  it('only accepts undefined', () => {
    expect(isUndefined(undefined)).toBe(true);
    [null, 0, '', NaN].forEach((v) => expect(isUndefined(v)).toBe(false));
  });
});
