import { describe, expect, it } from 'vitest';
import { addMonths } from './addMonths';

describe('addMonths', () => {
  it('adds and subtracts months across years', () => {
    expect(addMonths(new Date(2026, 0, 15), 13)).toEqual(new Date(2027, 1, 15));
    expect(addMonths(new Date(2026, 0, 15), -14)).toEqual(new Date(2024, 10, 15));
    expect(addMonths(new Date(2026, 0, 15), 0)).toEqual(new Date(2026, 0, 15));
  });
  it('clamps to the last day of shorter months', () => {
    expect(addMonths(new Date(2026, 0, 31), 1)).toEqual(new Date(2026, 1, 28));
    expect(addMonths(new Date(2024, 0, 31), 1)).toEqual(new Date(2024, 1, 29));
    expect(addMonths(new Date(2026, 2, 31), -1)).toEqual(new Date(2026, 1, 28));
  });
  it('keeps the time of day', () => {
    expect(addMonths(new Date(2026, 0, 31, 10, 30), 1)).toEqual(new Date(2026, 1, 28, 10, 30));
  });
  it('supports UTC', () => {
    const date = new Date(Date.UTC(2026, 0, 31, 12));
    expect(addMonths(date, 1, { utc: true }).toISOString()).toBe('2026-02-28T12:00:00.000Z');
  });
  it('throws on non-integer months and keeps invalid dates invalid', () => {
    expect(() => addMonths(new Date(), 0.5)).toThrow(RangeError);
    expect(addMonths(new Date(NaN), 1).getTime()).toBeNaN();
  });
});
