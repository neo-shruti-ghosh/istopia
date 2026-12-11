import { describe, expect, it } from 'vitest';
import { formatDate } from './formatDate';

describe('formatDate', () => {
  const date = new Date(2026, 0, 5, 9, 7, 3, 45);

  it('formats padded tokens', () => {
    expect(formatDate(date, 'YYYY-MM-DD HH:mm:ss.SSS')).toBe('2026-01-05 09:07:03.045');
  });
  it('formats unpadded and short tokens', () => {
    expect(formatDate(date, 'YY M D H m s')).toBe('26 1 5 9 7 3');
  });
  it('formats 12-hour time with AM/PM', () => {
    expect(formatDate(date, 'hh:mm A')).toBe('09:07 AM');
    expect(formatDate(date, 'h a')).toBe('9 am');
    expect(formatDate(new Date(2026, 0, 5, 15), 'h A')).toBe('3 PM');
    expect(formatDate(new Date(2026, 0, 5, 0), 'hh a')).toBe('12 am');
    expect(formatDate(new Date(2026, 0, 5, 12), 'h A')).toBe('12 PM');
  });
  it('keeps bracketed text literal', () => {
    expect(formatDate(date, '[Today is] YYYY [at] HH')).toBe('Today is 2026 at 09');
    expect(formatDate(date, '[]YYYY')).toBe('2026');
  });
  it('treats an unclosed bracket as literal to the end', () => {
    expect(formatDate(date, 'YYYY [at HH')).toBe('2026 at HH');
  });
  it('runs in linear time on hostile patterns', () => {
    const start = performance.now();
    expect(formatDate(date, '['.repeat(200000))).toBe('['.repeat(199999));
    expect(formatDate(date, '[a'.repeat(100000))).toBe(`a${'[a'.repeat(99999)}`);
    expect(formatDate(date, '[a]'.repeat(100000))).toBe('a'.repeat(100000));
    expect(performance.now() - start).toBeLessThan(1000);
  });
  it('supports UTC', () => {
    expect(formatDate(date, 'HH:mm', { utc: true })).toBe('14:07');
  });
  it('pads small and negative years', () => {
    const early = new Date(0);
    early.setFullYear(5, 0, 1);
    expect(formatDate(early, 'YYYY YY')).toBe('0005 05');
    const bc = new Date(0);
    bc.setFullYear(-44, 2, 15);
    expect(formatDate(bc, 'YYYY YY')).toBe('-0044 44');
  });
  it('throws on invalid dates', () => {
    expect(() => formatDate(new Date(NaN), 'YYYY')).toThrow(RangeError);
  });
});
