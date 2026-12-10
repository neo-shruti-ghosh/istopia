import { describe, expect, it } from 'vitest';
import { isString } from './isString';

describe('isString', () => {
  it('accepts string primitives', () => {
    expect(isString('')).toBe(true);
    expect(isString('abc')).toBe(true);
  });
  it('rejects everything else', () => {
    [new String('a'), 1, null, undefined, [], {}, Symbol('s')].forEach((v) =>
      expect(isString(v)).toBe(false),
    );
  });
});
