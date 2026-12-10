import { afterEach, describe, expect, it, vi } from 'vitest';
import { randomInt } from './randomInt';

describe('randomInt', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('hits both inclusive bounds', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0);
    expect(randomInt(1, 6)).toBe(1);
    vi.spyOn(Math, 'random').mockReturnValue(0.999999);
    expect(randomInt(1, 6)).toBe(6);
  });
  it('always stays within range', () => {
    const results = Array.from({ length: 500 }, () => randomInt(-3, 3));
    expect(results.every((n) => Number.isInteger(n) && n >= -3 && n <= 3)).toBe(true);
  });
  it('narrows fractional bounds inward', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0);
    expect(randomInt(1.2, 3.8)).toBe(2);
    expect(randomInt(5, 5)).toBe(5);
  });
  it('throws when no integer fits or bounds are invalid', () => {
    expect(() => randomInt(1.2, 1.8)).toThrow(RangeError);
    expect(() => randomInt(5, 1)).toThrow(RangeError);
    expect(() => randomInt(NaN, 1)).toThrow(RangeError);
    expect(() => randomInt(0, NaN)).toThrow(RangeError);
    expect(() => randomInt(0, Infinity)).toThrow(RangeError);
  });
});
