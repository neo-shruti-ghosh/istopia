import { describe, expect, it } from 'vitest';
import { parseDate } from './parseDate';

describe('parseDate', () => {
  it('parses common patterns in local time', () => {
    expect(parseDate('25/12/2026', 'DD/MM/YYYY')).toEqual(new Date(2026, 11, 25));
    expect(parseDate('2026-12-25 14:30:05.123', 'YYYY-MM-DD HH:mm:ss.SSS')).toEqual(
      new Date(2026, 11, 25, 14, 30, 5, 123),
    );
  });
  it('parses unpadded tokens', () => {
    expect(parseDate('5/1/2026 9:3:7', 'D/M/YYYY H:m:s')).toEqual(new Date(2026, 0, 5, 9, 3, 7));
  });
  it('parses in UTC', () => {
    expect(parseDate('2026-01-01', 'YYYY-MM-DD', { utc: true })?.toISOString()).toBe(
      '2026-01-01T00:00:00.000Z',
    );
  });
  it('handles bracketed literals and regex characters in the pattern', () => {
    expect(parseDate('Year 2026', '[Year] YYYY')).toEqual(new Date(2026, 0, 1));
    expect(parseDate('2026.01.02', 'YYYY.MM.DD')).toEqual(new Date(2026, 0, 2));
    expect(parseDate('2026x01x02', 'YYYY.MM.DD')).toBeNull();
  });
  it('escapes bracketed literals instead of treating them as regex syntax', () => {
    expect(parseDate('2026.01', 'YYYY[.]MM')).toEqual(new Date(2026, 0, 1));
    expect(parseDate('2026x01', 'YYYY[.]MM')).toBeNull();
    expect(parseDate('(a+)+', '[(a+)+]')).toEqual(new Date(1970, 0, 1));
    expect(parseDate('aaaa', '[(a+)+]')).toBeNull();
  });
  it('treats an unclosed bracket as literal to the end', () => {
    expect(parseDate('T YYYY', '[T YYYY')).toEqual(new Date(1970, 0, 1));
  });
  it('reads single-letter tokens greedily', () => {
    expect(parseDate('112', 'DM')).toEqual(new Date(1970, 1, 11));
    expect(parseDate('512', 'DMM')).toBeNull();
  });
  it('runs in linear time on hostile patterns and inputs', () => {
    const start = performance.now();
    expect(parseDate(`${'a'.repeat(5000)}!`, '[(a+)+]')).toBeNull();
    expect(parseDate(`${'1'.repeat(60)}x`, 'DM'.repeat(25))).toBeNull();
    expect(parseDate('x', '[a['.repeat(2000))).toBeNull();
    expect(parseDate('x', '[a]'.repeat(20000))).toBeNull();
    expect(parseDate('1'.repeat(100000), 'D'.repeat(1000))).toBeNull();
    expect(performance.now() - start).toBeLessThan(1000);
  });
  it('throws a RangeError for patterns too large for the regex engine', () => {
    expect(() => parseDate('x', '[a['.repeat(500000))).toThrow(RangeError);
  });
  it('defaults missing fields to 1970-01-01 00:00', () => {
    expect(parseDate('14:30', 'HH:mm')).toEqual(new Date(1970, 0, 1, 14, 30));
  });
  it('returns null for mismatches', () => {
    expect(parseDate('abc', 'YYYY')).toBeNull();
    expect(parseDate('2026-1-01', 'YYYY-MM-DD')).toBeNull();
    expect(parseDate('2026-01-01 extra', 'YYYY-MM-DD')).toBeNull();
  });
  it('returns null for impossible dates and times', () => {
    expect(parseDate('31/02/2026', 'DD/MM/YYYY')).toBeNull();
    expect(parseDate('2026-13-01', 'YYYY-MM-DD')).toBeNull();
    expect(parseDate('25:00', 'HH:mm')).toBeNull();
    expect(parseDate('10:60', 'HH:mm')).toBeNull();
  });
  it('returns null for local times skipped by DST, but not in UTC', () => {
    expect(parseDate('2026-03-08 02:30', 'YYYY-MM-DD HH:mm')).toBeNull();
    expect(parseDate('2026-03-08 02:30', 'YYYY-MM-DD HH:mm', { utc: true })).not.toBeNull();
  });
});
