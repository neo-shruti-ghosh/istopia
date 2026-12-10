import { describe, expect, it } from 'vitest';
import { unique } from './unique';

describe('unique', () => {
  it('removes duplicates preserving first-seen order', () => {
    expect(unique([3, 1, 3, 2, 1])).toEqual([3, 1, 2]);
  });
  it('deduplicates NaN and treats 0/-0 as equal', () => {
    expect(unique([NaN, NaN, 0, -0])).toEqual([NaN, 0]);
  });
  it('compares objects by reference', () => {
    const a = { x: 1 };
    expect(unique([a, a, { x: 1 }])).toHaveLength(2);
  });
  it('reads holes as undefined', () => {
    // eslint-disable-next-line no-sparse-arrays
    expect(unique([1, , 1, undefined])).toEqual([1, undefined]);
  });
  it('does not mutate the input', () => {
    const input = [1, 1];
    unique(input);
    expect(input).toEqual([1, 1]);
  });
});
