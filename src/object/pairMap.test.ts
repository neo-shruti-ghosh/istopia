import { describe, expect, it } from 'vitest';
import { createPairMap } from './pairMap';

describe('createPairMap', () => {
  it('stores values per (a, b) pair', () => {
    const map = createPairMap<string>();
    const a = {};
    const b1 = {};
    const b2 = {};
    const b3 = new Set(); // a user Set must not be confused with internal storage
    expect(map.get(a, b1)).toBeUndefined();
    map.set(a, b1, 'first');
    map.set(a, b2, 'second');
    map.set(a, b3, 'third');
    expect(map.get(a, b1)).toBe('first');
    expect(map.get(a, b2)).toBe('second');
    expect(map.get(a, b3)).toBe('third');
    expect(map.get(a, {})).toBeUndefined();
    expect(map.get(b1, a)).toBeUndefined();
  });
  it('overwrites existing pairs', () => {
    const map = createPairMap<number>();
    const a = {};
    const b1 = {};
    const b2 = {};
    map.set(a, b1, 1);
    map.set(a, b1, 2);
    map.set(a, b2, 3);
    map.set(a, b2, 4);
    expect(map.get(a, b1)).toBe(2);
    expect(map.get(a, b2)).toBe(4);
  });
});
