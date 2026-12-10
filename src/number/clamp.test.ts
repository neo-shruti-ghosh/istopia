import { describe, expect, it } from 'vitest';
import { clamp } from './clamp';

describe('clamp', () => {
  it('clamps into the range', () => {
    expect(clamp(15, 0, 10)).toBe(10);
    expect(clamp(-5, 0, 10)).toBe(0);
    expect(clamp(5, 0, 10)).toBe(5);
    expect(clamp(Infinity, 0, 10)).toBe(10);
  });
  it('allows a zero-width range', () => {
    expect(clamp(5, 3, 3)).toBe(3);
  });
  it('propagates NaN input', () => {
    expect(clamp(NaN, 0, 10)).toBeNaN();
  });
  it('throws on invalid bounds', () => {
    expect(() => clamp(1, 10, 0)).toThrow(RangeError);
    expect(() => clamp(1, NaN, 0)).toThrow(RangeError);
    expect(() => clamp(1, 0, NaN)).toThrow(RangeError);
  });
});
