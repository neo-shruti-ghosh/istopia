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
  it('returns the input for an empty path', () => {
    expect(get(data, '')).toBe(data);
    expect(get(data, [])).toBe(data);
  });
});
