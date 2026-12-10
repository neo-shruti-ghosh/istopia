import { describe, expect, it } from 'vitest';
import { fromTimestamp } from './fromTimestamp';

describe('fromTimestamp', () => {
  it('reads milliseconds by default', () => {
    expect(fromTimestamp(1767225600000).toISOString()).toBe('2026-01-01T00:00:00.000Z');
  });
  it('reads seconds', () => {
    expect(fromTimestamp(1767225600, 's').toISOString()).toBe('2026-01-01T00:00:00.000Z');
  });
  it('returns an invalid date for NaN', () => {
    expect(fromTimestamp(NaN).getTime()).toBeNaN();
  });
});
