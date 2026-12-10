import { describe, expect, it } from 'vitest';
import { isDate } from './isDate';

describe('isDate', () => {
  it('accepts valid dates', () => {
    expect(isDate(new Date())).toBe(true);
    expect(isDate(new Date(0))).toBe(true);
  });
  it('rejects invalid dates and date-like values', () => {
    [new Date('nope'), new Date(NaN), Date.now(), '2024-01-01', {}].forEach((v) =>
      expect(isDate(v)).toBe(false),
    );
  });
});
