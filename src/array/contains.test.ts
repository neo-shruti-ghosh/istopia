import { describe, expect, it } from 'vitest';
import { contains } from './contains';

describe('contains', () => {
  it('finds values with SameValueZero', () => {
    expect(contains([1, 2, 3], 2)).toBe(true);
    expect(contains([1, 2, 3], 4)).toBe(false);
    expect(contains([1, NaN], NaN)).toBe(true);
    expect(contains([0], -0)).toBe(true);
    expect(contains([1], '1')).toBe(false);
  });
  it('matches objects by reference', () => {
    const obj = { a: 1 };
    expect(contains([obj], obj)).toBe(true);
    expect(contains([obj], { a: 1 })).toBe(false);
  });
  it('accepts values of any type', () => {
    const allowed = ['a', 'b'] as const;
    const input: string = 'c';
    expect(contains(allowed, input)).toBe(false);
  });
  it('reads holes as undefined and handles empty arrays', () => {
    expect(contains(new Array<number>(2), undefined)).toBe(true);
    expect(contains([], undefined)).toBe(false);
  });
});
