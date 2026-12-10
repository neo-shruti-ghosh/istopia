import { describe, expect, it } from 'vitest';
import { containsAll } from './containsAll';

describe('containsAll', () => {
  it('requires every item to be present', () => {
    expect(containsAll([1, 2, 3], [3, 1])).toBe(true);
    expect(containsAll([1, 2, 3], [1, 4])).toBe(false);
  });
  it('ignores duplicates and treats empty items as true', () => {
    expect(containsAll([1], [1, 1])).toBe(true);
    expect(containsAll([1], [])).toBe(true);
    expect(containsAll([], [])).toBe(true);
  });
  it('uses SameValueZero', () => {
    expect(containsAll([NaN, 0], [NaN, -0])).toBe(true);
    expect(containsAll([{ a: 1 }], [{ a: 1 }])).toBe(false);
  });
  it('reads holes as undefined', () => {
    expect(containsAll([1], new Array<number>(1))).toBe(false);
    expect(containsAll([undefined], new Array<number>(1))).toBe(true);
  });
});
