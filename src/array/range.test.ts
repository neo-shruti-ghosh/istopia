import { describe, expect, it } from 'vitest';
import { range } from './range';

describe('range', () => {
  it('counts from 0 with one argument', () => {
    expect(range(4)).toEqual([0, 1, 2, 3]);
    expect(range(0)).toEqual([]);
    expect(range(-3)).toEqual([0, -1, -2]);
  });
  it('supports start, end, and step', () => {
    expect(range(1, 5)).toEqual([1, 2, 3, 4]);
    expect(range(1, 10, 3)).toEqual([1, 4, 7]);
    expect(range(3, 0)).toEqual([3, 2, 1]);
    expect(range(10, 0, -5)).toEqual([10, 5]);
  });
  it('returns [] when the step points away from end', () => {
    expect(range(0, 5, -1)).toEqual([]);
    expect(range(2, 2)).toEqual([]);
  });
  it('avoids float drift with fractional steps', () => {
    expect(range(0, 1, 0.25)).toEqual([0, 0.25, 0.5, 0.75]);
    expect(range(0, 0.3, 0.1)).toHaveLength(3);
  });
  it('throws on zero step or non-finite input', () => {
    expect(() => range(0, 5, 0)).toThrow(RangeError);
    expect(() => range(Infinity)).toThrow(RangeError);
    expect(() => range(0, NaN)).toThrow(RangeError);
    expect(() => range(0, 5, NaN)).toThrow(RangeError);
  });
  it('allows up to 10 million items', () => {
    expect(range(10_000_000)).toHaveLength(10_000_000);
  });
  it('throws instead of allocating more than 10 million items', () => {
    expect(() => range(10_000_001)).toThrow(RangeError);
    expect(() => range(0, 1e9)).toThrow(RangeError);
    expect(() => range(0, 1e308, 1e-300)).toThrow(RangeError);
  });
});
