import { runInNewContext } from 'node:vm';
import { describe, expect, it } from 'vitest';
import { isObject } from './isObject';

describe('isObject', () => {
  it('accepts plain objects', () => {
    expect(isObject({})).toBe(true);
    expect(isObject({ a: 1 })).toBe(true);
    expect(isObject(new Object())).toBe(true);
  });
  it('accepts null-prototype objects', () => {
    expect(isObject(Object.create(null))).toBe(true);
  });
  it('accepts plain objects from another realm', () => {
    expect(isObject(runInNewContext('({ a: 1 })'))).toBe(true);
  });
  it('rejects non-plain objects and primitives', () => {
    class Foo {
      method() {}
    }
    [null, undefined, [], new Date(), new Map(), new Foo(), () => {}, 'a', 1].forEach((v) =>
      expect(isObject(v)).toBe(false),
    );
  });
});
