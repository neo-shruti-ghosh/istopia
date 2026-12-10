import { describe, expect, it } from 'vitest';
import { isPrimitive } from './isPrimitive';

describe('isPrimitive', () => {
  it('accepts every primitive type', () => {
    ['s', 1, NaN, true, 1n, Symbol('x'), null, undefined].forEach((v) =>
      expect(isPrimitive(v)).toBe(true),
    );
  });
  it('rejects objects, boxed primitives, and functions', () => {
    [{}, [], new String('s'), () => {}].forEach((v) => expect(isPrimitive(v)).toBe(false));
  });
});
