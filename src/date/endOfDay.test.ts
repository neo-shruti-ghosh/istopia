import { describe, expect, it } from 'vitest';
import { endOfDay } from './endOfDay';

describe('endOfDay', () => {
  it('sets the time to the last millisecond of the day', () => {
    expect(endOfDay(new Date(2026, 4, 5, 13, 45))).toEqual(new Date(2026, 4, 5, 23, 59, 59, 999));
  });
  it('supports UTC', () => {
    const date = new Date(Date.UTC(2026, 4, 5, 2)); // May 4, 22:00 local
    expect(endOfDay(date)).toEqual(new Date(2026, 4, 4, 23, 59, 59, 999));
    expect(endOfDay(date, { utc: true }).toISOString()).toBe('2026-05-05T23:59:59.999Z');
  });
});
