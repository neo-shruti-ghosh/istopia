import { describe, expect, it } from 'vitest';
import { addDays } from './addDays';

describe('addDays', () => {
  it('adds and subtracts days across month and year boundaries', () => {
    expect(addDays(new Date(2026, 0, 30), 3)).toEqual(new Date(2026, 1, 2));
    expect(addDays(new Date(2026, 0, 1), -1)).toEqual(new Date(2025, 11, 31));
    expect(addDays(new Date(2026, 0, 1), 0)).toEqual(new Date(2026, 0, 1));
  });
  it('keeps wall-clock time across DST in local mode', () => {
    const before = new Date(2026, 2, 7, 12);
    const after = addDays(before, 1);
    expect(after).toEqual(new Date(2026, 2, 8, 12));
    expect(after.getTime() - before.getTime()).toBe(23 * 3_600_000);
  });
  it('adds exact 24-hour days in UTC mode', () => {
    const before = new Date(2026, 2, 7, 12);
    expect(addDays(before, 1, { utc: true }).getTime() - before.getTime()).toBe(86_400_000);
  });
  it('does not mutate the input', () => {
    const date = new Date(2026, 0, 1);
    addDays(date, 5);
    expect(date).toEqual(new Date(2026, 0, 1));
  });
  it('throws on non-integer days and keeps invalid dates invalid', () => {
    expect(() => addDays(new Date(), 1.5)).toThrow(RangeError);
    expect(addDays(new Date(NaN), 1).getTime()).toBeNaN();
  });
});
