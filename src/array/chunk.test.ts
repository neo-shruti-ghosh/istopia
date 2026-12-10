import { describe, expect, it } from 'vitest';
import { chunk } from './chunk';

describe('chunk', () => {
  it('splits into equal groups with a remainder', () => {
    expect(chunk([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
    expect(chunk([1, 2, 3, 4], 2)).toEqual([
      [1, 2],
      [3, 4],
    ]);
  });
  it('handles sizes larger than the array and empty arrays', () => {
    expect(chunk([1, 2], 5)).toEqual([[1, 2]]);
    expect(chunk([], 3)).toEqual([]);
  });
  it('reads holes as undefined', () => {
    expect(chunk(new Array<number>(3), 2)).toEqual([[undefined, undefined], [undefined]]);
  });
  it('throws on invalid sizes', () => {
    [0, -1, 1.5, NaN, Infinity].forEach((size) =>
      expect(() => chunk([1], size)).toThrow(RangeError),
    );
  });
});
