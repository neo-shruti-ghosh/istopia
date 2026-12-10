import { describe, expect, it } from 'vitest';
import { isArray } from './isArray';

describe('isArray', () => {
  it('accepts arrays, including sparse ones', () => {
    expect(isArray([])).toBe(true);
    expect(isArray(new Array(3))).toBe(true);
  });
  it('rejects array-likes', () => {
    [{ length: 0 }, 'abc', new Set(), new Uint8Array(1)].forEach((v) =>
      expect(isArray(v)).toBe(false),
    );
  });
});
