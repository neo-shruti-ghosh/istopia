import { describe, expect, it } from 'vitest';
import { isEqual } from './isEqual';

describe('isEqual', () => {
  it('compares primitives with SameValueZero', () => {
    expect(isEqual(1, 1)).toBe(true);
    expect(isEqual(NaN, NaN)).toBe(true);
    expect(isEqual(0, -0)).toBe(true);
    expect(isEqual('a', 'b')).toBe(false);
    expect(isEqual(1, '1')).toBe(false);
    expect(isEqual(null, undefined)).toBe(false);
    expect(isEqual(null, {})).toBe(false);
    expect(isEqual({}, null)).toBe(false);
  });
  it('compares nested objects and arrays', () => {
    expect(isEqual({ a: [1, { b: NaN }] }, { a: [1, { b: NaN }] })).toBe(true);
    expect(isEqual({ a: [1, { b: 2 }] }, { a: [1, { b: 3 }] })).toBe(false);
    expect(isEqual([1, 2], [1, 2, 3])).toBe(false);
    expect(isEqual({ a: 1 }, { a: 1, b: 2 })).toBe(false);
    expect(isEqual({ a: 1, b: undefined }, { a: 1, c: undefined })).toBe(false);
    expect(isEqual([], {})).toBe(false);
  });
  it('compares symbol keys and ignores non-enumerable ones', () => {
    const sym = Symbol('s');
    expect(isEqual({ [sym]: 1 }, { [sym]: 1 })).toBe(true);
    expect(isEqual({ [sym]: 1 }, { [sym]: 2 })).toBe(false);
    const hidden = Object.defineProperty({ a: 1 }, 'b', { value: 1, enumerable: false });
    expect(isEqual({ a: 1, b: 1 }, hidden)).toBe(false);
  });
  it('treats null-prototype and regular plain objects alike', () => {
    expect(isEqual(Object.assign(Object.create(null), { a: 1 }), { a: 1 })).toBe(true);
  });
  it('requires matching prototypes for non-plain objects', () => {
    class A {
      x = 1;
    }
    class B {
      x = 1;
    }
    expect(isEqual(new A(), new A())).toBe(true);
    expect(isEqual(new A(), new B())).toBe(false);
  });
  it('compares dates and regexps by value', () => {
    expect(isEqual(new Date(0), new Date(0))).toBe(true);
    expect(isEqual(new Date(0), new Date(1))).toBe(false);
    expect(isEqual(new Date(NaN), new Date(NaN))).toBe(true);
    expect(isEqual(/a/gi, /a/gi)).toBe(true);
    expect(isEqual(/a/g, /a/i)).toBe(false);
    expect(isEqual(/a/, /b/)).toBe(false);
  });
  it('compares maps and sets', () => {
    expect(isEqual(new Map([['k', { v: 1 }]]), new Map([['k', { v: 1 }]]))).toBe(true);
    expect(isEqual(new Map([['k', 1]]), new Map([['k', 2]]))).toBe(false);
    expect(isEqual(new Map([['k', 1]]), new Map([['j', 1]]))).toBe(false);
    expect(isEqual(new Map([['k', 1]]), new Map())).toBe(false);
    expect(isEqual(new Set([1, NaN]), new Set([NaN, 1]))).toBe(true);
    expect(isEqual(new Set([1]), new Set([2]))).toBe(false);
    expect(isEqual(new Set([1]), new Set([1, 2]))).toBe(false);
  });
  it('treats holes like undefined', () => {
    expect(isEqual(new Array(2), [undefined, undefined])).toBe(true);
  });
  it('handles circular references', () => {
    const a: Record<string, unknown> = { name: 'x' };
    a.self = a;
    const b: Record<string, unknown> = { name: 'x' };
    b.self = b;
    expect(isEqual(a, b)).toBe(true);
    const c: Record<string, unknown> = { name: 'y' };
    c.self = c;
    expect(isEqual(a, c)).toBe(false);
  });
  it('compares structures nested deeper than the call stack', () => {
    const nest = (leaf: unknown) =>
      Array.from({ length: 100_000 }).reduce<unknown>((inner) => ({ child: [inner] }), leaf);
    expect(isEqual(nest(1), nest(1))).toBe(true);
    expect(isEqual(nest(1), nest(2))).toBe(false);
  });
  it('treats cycles of different lengths with the same shape as equal', () => {
    const a: Record<string, unknown> = {};
    a.self = a;
    const b: Record<string, unknown> = {};
    b.self = { self: b };
    expect(isEqual(a, b)).toBe(true);
  });
  it('handles very wide structures', () => {
    const wide = Array.from({ length: 200_000 }, (_, i) => ({ i }));
    expect(isEqual(wide, structuredClone(wide))).toBe(true);
  });
  it('compares repeated references to equal-but-distinct objects', () => {
    const x = { v: 1 };
    expect(isEqual([x, x], [{ v: 1 }, { v: 1 }])).toBe(true);
  });
  it('compares functions by reference', () => {
    const fn = () => 1;
    expect(isEqual({ fn }, { fn })).toBe(true);
    expect(isEqual({ fn }, { fn: () => 1 })).toBe(false);
  });
});
