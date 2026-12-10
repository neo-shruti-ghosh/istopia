import { describe, expect, expectTypeOf, it } from 'vitest';
import { isNumber } from '../is/isNumber';
import { partition } from './partition';

describe('partition', () => {
  it('splits into passing and failing groups', () => {
    expect(partition([1, 2, 3, 4], (n) => n > 2)).toEqual([
      [3, 4],
      [1, 2],
    ]);
  });
  it('passes the index to the predicate', () => {
    expect(partition(['a', 'b', 'c'], (_, i) => i === 1)).toEqual([['b'], ['a', 'c']]);
  });
  it('narrows types with a type-guard predicate', () => {
    const [nums, rest] = partition([1, 'a', 2] as (number | string)[], isNumber);
    expect(nums).toEqual([1, 2]);
    expect(rest).toEqual(['a']);
    expectTypeOf(nums).toEqualTypeOf<number[]>();
    expectTypeOf(rest).toEqualTypeOf<string[]>();
  });
  it('reads holes as undefined and handles empty arrays', () => {
    expect(partition(new Array<number>(2), (n) => n === undefined)).toEqual([
      [undefined, undefined],
      [],
    ]);
    expect(partition([], () => true)).toEqual([[], []]);
  });
});
