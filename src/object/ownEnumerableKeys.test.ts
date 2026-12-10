import { describe, expect, it } from 'vitest';
import { ownEnumerableKeys } from './ownEnumerableKeys';

describe('ownEnumerableKeys', () => {
  it('returns own enumerable string and symbol keys only', () => {
    const sym = Symbol('s');
    const obj = Object.create({ inherited: 1 }) as Record<PropertyKey, unknown>;
    obj.a = 1;
    obj[sym] = 2;
    Object.defineProperty(obj, 'hidden', { value: 3, enumerable: false });
    expect(ownEnumerableKeys(obj)).toEqual(['a', sym]);
  });
});
