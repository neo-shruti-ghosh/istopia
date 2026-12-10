import { describe, expect, it } from 'vitest';
import { omit } from './omit';

describe('omit', () => {
  it('omits the given keys', () => {
    expect(omit({ a: 1, b: 2, c: 3 }, ['b'])).toEqual({ a: 1, c: 3 });
  });
  it('keeps symbol keys and handles numeric keys', () => {
    const sym = Symbol('s');
    const result = omit({ [sym]: 1, 2: 'two', x: 0 }, [2]);
    expect(result[sym]).toBe(1);
    expect(result).toEqual({ x: 0, [sym]: 1 });
  });
  it('can omit symbol keys', () => {
    const sym = Symbol('s');
    expect(Reflect.ownKeys(omit({ [sym]: 1, a: 1 }, [sym]))).toEqual(['a']);
  });
  it('ignores inherited and non-enumerable properties', () => {
    const obj = Object.create({ inherited: 1 }) as Record<string, number>;
    Object.defineProperty(obj, 'hidden', { value: 1, enumerable: false });
    obj.own = 1;
    expect(omit(obj, [])).toEqual({ own: 1 });
  });
  it('does not mutate input', () => {
    const obj = { a: 1, b: 2 };
    omit(obj, ['a']);
    expect(obj).toEqual({ a: 1, b: 2 });
  });
});
