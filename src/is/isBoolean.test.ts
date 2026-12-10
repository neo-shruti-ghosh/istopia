import { describe, expect, it } from 'vitest';
import { isBoolean } from './isBoolean';

describe('isBoolean', () => {
  it('accepts booleans', () => {
    expect(isBoolean(true)).toBe(true);
    expect(isBoolean(false)).toBe(true);
  });
  it('rejects truthy/falsy look-alikes', () => {
    [0, 1, '', 'true', null, new Boolean(true)].forEach((v) => expect(isBoolean(v)).toBe(false));
  });
});
