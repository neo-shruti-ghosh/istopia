import { describe, expect, it } from 'vitest';
import { containsAny } from './containsAny';

describe('containsAny', () => {
  it('requires at least one item to be present', () => {
    expect(containsAny([1, 2, 3], [9, 3])).toBe(true);
    expect(containsAny([1, 2, 3], [8, 9])).toBe(false);
  });
  it('treats empty items as false', () => {
    expect(containsAny([1], [])).toBe(false);
  });
  it('uses SameValueZero', () => {
    expect(containsAny([NaN], [NaN])).toBe(true);
    expect(containsAny([{ a: 1 }], [{ a: 1 }])).toBe(false);
  });
  it('reads holes as undefined', () => {
    expect(containsAny([undefined], new Array<number>(1))).toBe(true);
  });
});
