import { describe, expect, expectTypeOf, it } from 'vitest';
import { hasKey } from './hasKey';

describe('hasKey', () => {
  it('detects own keys', () => {
    expect(hasKey({ a: 1 }, 'a')).toBe(true);
    expect(hasKey({ a: undefined }, 'a')).toBe(true);
    expect(hasKey({ a: 1 }, 'b')).toBe(false);
  });
  it('ignores inherited keys', () => {
    expect(hasKey({}, 'toString')).toBe(false);
    expect(hasKey(Object.create({ inherited: 1 }) as object, 'inherited')).toBe(false);
  });
  it('supports symbol and numeric keys', () => {
    const sym = Symbol('s');
    expect(hasKey({ [sym]: 1 }, sym)).toBe(true);
    expect(hasKey({ 1: 'x' }, 1)).toBe(true);
    expect(hasKey({ 1: 'x' }, '1')).toBe(true);
  });
  it('works with null-prototype objects', () => {
    const obj = Object.assign(Object.create(null) as object, { a: 1 });
    expect(hasKey(obj, 'a')).toBe(true);
  });
  it('narrows the key', () => {
    const prices = { apple: 1, pear: 2 };
    const input: string = 'apple';
    if (hasKey(prices, input)) {
      expectTypeOf(input).toEqualTypeOf<'apple' | 'pear'>();
      expect(prices[input]).toBe(1);
    }
  });
});
