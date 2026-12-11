import { describe, expect, it } from 'vitest';
import { get } from './get';

describe('get', () => {
  const data = { a: { b: [{ c: 1 }, { c: null }] }, 'x.y': 'dotted', zero: 0 };

  it('reads nested values with dot and bracket paths', () => {
    expect(get(data, 'a.b[0].c')).toBe(1);
    expect(get(data, 'a.b.0.c')).toBe(1);
    expect(get(data, 'a.b[1].c')).toBeNull();
  });
  it('accepts an array path for keys containing dots', () => {
    expect(get(data, ['x.y'])).toBe('dotted');
    expect(get(data, ['a', 'b', 0, 'c'])).toBe(1);
  });
  it('returns the default for missing or nil paths', () => {
    expect(get(data, 'a.missing.deep')).toBeUndefined();
    expect(get(data, 'a.b[1].c.d', 'fallback')).toBe('fallback');
    expect(get(null, 'a', 'fallback')).toBe('fallback');
    expect(get(undefined, ['a'])).toBeUndefined();
  });
  it('keeps falsy non-undefined values over the default', () => {
    expect(get(data, 'zero', 5)).toBe(0);
    expect(get(data, 'a.b[1].c', 5)).toBeNull();
  });
  it('reads properties of primitives', () => {
    expect(get('abc', 'length')).toBe(3);
  });
  it('never resolves __proto__, constructor, or prototype through the prototype chain', () => {
    expect(get({}, '__proto__')).toBeUndefined();
    expect(get({}, 'constructor')).toBeUndefined();
    expect(get({}, 'constructor.constructor', 'blocked')).toBe('blocked');
    expect(get({}, ['constructor', 'prototype'])).toBeUndefined();
    expect(get([], 'constructor')).toBeUndefined();
    expect(get('abc', 'constructor')).toBeUndefined();
    expect(get({ fn: () => 1 }, 'fn.constructor')).toBeUndefined();
    expect(get(Object.create({ prototype: 1 }) as object, 'prototype')).toBeUndefined();
  });
  it('still reads those names as own properties', () => {
    expect(get({ constructor: 'own' }, 'constructor')).toBe('own');
    expect(get(JSON.parse('{"__proto__": {"x": 1}}'), '__proto__.x')).toBe(1);
    class Foo {
      method() {}
    }
    expect(get({ Foo }, 'Foo.prototype')).toBe(Foo.prototype);
  });
  it('still reads other inherited properties such as getters', () => {
    expect(get({ m: new Map([[1, 1]]) }, 'm.size')).toBe(1);
    expect(get([1, 2], 'length')).toBe(2);
  });
  it('returns the input for an empty path', () => {
    expect(get(data, '')).toBe(data);
    expect(get(data, [])).toBe(data);
  });
});
