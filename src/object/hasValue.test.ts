import { describe, expect, it } from 'vitest';
import { hasValue } from './hasValue';

describe('hasValue', () => {
  it('finds values among own properties', () => {
    expect(hasValue({ a: 1, b: 2 }, 2)).toBe(true);
    expect(hasValue({ a: 1 }, 3)).toBe(false);
    expect(hasValue({}, undefined)).toBe(false);
  });
  it('uses SameValueZero', () => {
    expect(hasValue({ a: NaN }, NaN)).toBe(true);
    expect(hasValue({ a: 0 }, -0)).toBe(true);
    expect(hasValue({ a: 1 }, NaN)).toBe(false);
    expect(hasValue({ a: '1' }, 1)).toBe(false);
  });
  it('matches objects by reference', () => {
    const inner = { x: 1 };
    expect(hasValue({ a: inner }, inner)).toBe(true);
    expect(hasValue({ a: { x: 1 } }, { x: 1 })).toBe(false);
  });
  it('checks symbol-keyed values but not inherited or non-enumerable ones', () => {
    expect(hasValue({ [Symbol('s')]: 'x' }, 'x')).toBe(true);
    expect(hasValue(Object.create({ a: 'x' }) as object, 'x')).toBe(false);
    expect(hasValue(Object.defineProperty({}, 'a', { value: 'x' }), 'x')).toBe(false);
  });
  it('works on arrays', () => {
    expect(hasValue(['x'], 'x')).toBe(true);
  });
});
