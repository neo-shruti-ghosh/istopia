import { describe, expect, it } from 'vitest';
import { toTimestamp } from './toTimestamp';

describe('toTimestamp', () => {
  const date = new Date(Date.UTC(2026, 0, 1, 0, 0, 0, 999));

  it('returns milliseconds by default', () => {
    expect(toTimestamp(date)).toBe(1767225600999);
  });
  it('returns whole seconds, rounding down', () => {
    expect(toTimestamp(date, 's')).toBe(1767225600);
    expect(toTimestamp(new Date(-1), 's')).toBe(-1);
  });
  it('returns NaN for invalid dates', () => {
    expect(toTimestamp(new Date(NaN))).toBeNaN();
    expect(toTimestamp(new Date(NaN), 's')).toBeNaN();
  });
});
