import { describe, expect, it } from 'vitest';
import { startOfDay } from './startOfDay';

describe('startOfDay', () => {
  it('resets the time to midnight', () => {
    expect(startOfDay(new Date(2026, 4, 5, 13, 45, 10, 500))).toEqual(new Date(2026, 4, 5));
  });
  it('supports UTC', () => {
    const date = new Date(Date.UTC(2026, 4, 5, 2)); // May 4, 22:00 local
    expect(startOfDay(date)).toEqual(new Date(2026, 4, 4));
    expect(startOfDay(date, { utc: true }).toISOString()).toBe('2026-05-05T00:00:00.000Z');
  });
  it('does not mutate the input', () => {
    const date = new Date(2026, 4, 5, 13);
    startOfDay(date);
    expect(date.getHours()).toBe(13);
  });
});
