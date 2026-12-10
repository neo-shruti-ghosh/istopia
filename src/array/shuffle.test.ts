import { afterEach, describe, expect, it, vi } from 'vitest';
import { shuffle } from './shuffle';

describe('shuffle', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('orders items by their random keys', () => {
    const keys = [0.9, 0.1, 0.5];
    vi.spyOn(Math, 'random').mockImplementation(() => keys.shift() ?? 0);
    expect(shuffle(['a', 'b', 'c'])).toEqual(['b', 'c', 'a']);
  });
  it('keeps the same items and does not mutate the input', () => {
    const input = Array.from({ length: 50 }, (_, i) => i);
    const result = shuffle(input);
    expect(result).not.toBe(input);
    expect([...result].sort((a, b) => a - b)).toEqual(input);
    expect(input).toEqual(Array.from({ length: 50 }, (_, i) => i));
  });
  it('reads holes as undefined and handles empty arrays', () => {
    expect(shuffle(new Array<number>(2))).toEqual([undefined, undefined]);
    expect(shuffle([])).toEqual([]);
  });
});
