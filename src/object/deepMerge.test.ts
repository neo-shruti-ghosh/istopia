import { describe, expect, expectTypeOf, it } from 'vitest';
import { deepMerge } from './deepMerge';

describe('deepMerge', () => {
  it('merges nested plain objects', () => {
    expect(deepMerge({ a: { x: 1, y: 2 }, b: 1 }, { a: { y: 3, z: 4 }, c: 2 })).toEqual({
      a: { x: 1, y: 3, z: 4 },
      b: 1,
      c: 2,
    });
  });
  it('replaces arrays instead of merging them', () => {
    expect(deepMerge({ list: [1, 2, 3] }, { list: [9] })).toEqual({ list: [9] });
  });
  it('replaces when either side is not a plain object', () => {
    const date = new Date(0);
    expect(deepMerge({ a: { x: 1 } }, { a: date }).a).toBe(date);
    expect(deepMerge({ a: 1 }, { a: { x: 1 } })).toEqual({ a: { x: 1 } });
    expect(deepMerge({ a: { x: 1 } }, { a: null })).toEqual({ a: null });
  });
  it('lets undefined in the source overwrite', () => {
    expect(deepMerge({ a: 1 }, { a: undefined })).toEqual({ a: undefined });
  });
  it('merges symbol keys and null-prototype objects', () => {
    const sym = Symbol('s');
    const target = Object.assign(Object.create(null) as Record<PropertyKey, unknown>, { a: 1 });
    const result = deepMerge(target, { [sym]: 2 });
    expect(result).toEqual({ a: 1, [sym]: 2 });
  });
  it('does not mutate inputs', () => {
    const target = { a: { x: 1 } };
    const source = { a: { y: 2 } };
    const result = deepMerge(target, source);
    expect(target).toEqual({ a: { x: 1 } });
    expect(source).toEqual({ a: { y: 2 } });
    expect(result.a).not.toBe(target.a);
    expect(result.a).not.toBe(source.a);
  });
  it('is safe against prototype pollution', () => {
    const malicious = JSON.parse('{"__proto__": {"polluted": true}}') as object;
    const result = deepMerge({}, malicious);
    expect(({} as Record<string, unknown>).polluted).toBeUndefined();
    expect(Object.getPrototypeOf(result)).toBe(Object.prototype);
    expect(Object.hasOwn(result, '__proto__')).toBe(true);
  });
  it('infers a merged type', () => {
    const result = deepMerge({ a: { x: 1 }, b: 'keep' }, { a: { y: 'two' } });
    expectTypeOf(result.a.x).toEqualTypeOf<number>();
    expectTypeOf(result.a.y).toEqualTypeOf<string>();
    expectTypeOf(result.b).toEqualTypeOf<string>();
  });
});
