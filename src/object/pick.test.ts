import { describe, expect, it } from 'vitest';
import { pick } from './pick';

describe('pick', () => {
  it('picks the given keys', () => {
    expect(pick({ a: 1, b: 2, c: 3 }, ['a', 'c'])).toEqual({ a: 1, c: 3 });
  });
  it('supports symbol and numeric keys', () => {
    const sym = Symbol('s');
    const result = pick({ [sym]: 1, 2: 'two', x: 0 }, [sym, 2]);
    expect(result[sym]).toBe(1);
    expect(result[2]).toBe('two');
    expect(Object.keys(result)).toEqual(['2']);
  });
  it('skips missing and inherited keys', () => {
    const obj = Object.create({ inherited: 1 }) as { inherited: number; own?: number };
    expect(pick(obj, ['inherited', 'own'])).toEqual({});
  });
  it('works on null-prototype objects and does not mutate input', () => {
    const obj = Object.assign(Object.create(null) as { a: number; b: number }, { a: 1, b: 2 });
    expect(pick(obj, ['a'])).toEqual({ a: 1 });
    expect(obj).toEqual(Object.assign(Object.create(null), { a: 1, b: 2 }));
  });
  it('copies a __proto__ key as a plain property', () => {
    const obj = JSON.parse('{"__proto__": {"polluted": true}}') as Record<string, unknown>;
    const result = pick(obj, ['__proto__']);
    expect(Object.hasOwn(result, '__proto__')).toBe(true);
    expect(({} as Record<string, unknown>).polluted).toBeUndefined();
  });
});
