import { describe, expect, it } from 'vitest';
import { isNull } from './isNull';

describe('isNull', () => {
  it('only accepts null', () => {
    expect(isNull(null)).toBe(true);
    [undefined, 0, '', NaN, {}].forEach((v) => expect(isNull(v)).toBe(false));
  });
});
