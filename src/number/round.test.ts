import { describe, expect, it } from 'vitest';
import { round } from './round';

describe('round', () => {
  it('rounds to whole numbers by default', () => {
    expect(round(2.5)).toBe(3);
    expect(round(2.4)).toBe(2);
    expect(round(-2.5)).toBe(-2);
  });
  it('rounds to a given precision without float errors', () => {
    expect(round(3.14159, 2)).toBe(3.14);
    expect(round(1.005, 2)).toBe(1.01);
    expect(round(0.1 + 0.2, 10)).toBe(0.3);
  });
  it('supports negative precision', () => {
    expect(round(1234, -2)).toBe(1200);
    expect(round(1250, -2)).toBe(1300);
  });
  it('handles numbers already in exponent notation', () => {
    expect(round(1.23456e-7, 9)).toBe(1.23e-7);
    expect(round(1e21, 2)).toBe(1e21);
  });
  it('returns the value when precision exceeds what a double can hold', () => {
    expect(round(1.5, 400)).toBe(1.5);
    expect(round(1e-5, 400)).toBe(1e-5);
    expect(round(1e300, 9)).toBe(1e300);
    expect(round(1234, -400)).toBe(0);
  });
  it('returns NaN and Infinity unchanged', () => {
    expect(round(NaN, 2)).toBeNaN();
    expect(round(Infinity, 2)).toBe(Infinity);
    expect(round(-Infinity)).toBe(-Infinity);
  });
  it('throws on non-integer precision', () => {
    expect(() => round(1, 1.5)).toThrow(RangeError);
    expect(() => round(1, NaN)).toThrow(RangeError);
  });
});
