import { type DateOptions, getParts } from './parts';

const pad = (value: number, length = 2): string =>
  (value < 0 ? '-' : '') + String(Math.abs(value)).padStart(length, '0');

/**
 * Formats a date with a pattern, in local time (or UTC with `{ utc: true }`).
 *
 * Tokens: `YYYY` `YY` (year), `MM` `M` (month), `DD` `D` (day), `HH` `H` (24-hour),
 * `hh` `h` (12-hour), `mm` `m` (minutes), `ss` `s` (seconds), `SSS` (milliseconds),
 * `A` / `a` (AM/PM, am/pm). Wrap literal text in brackets: `[at]` (an unclosed `[` makes
 * the rest literal). Runs in linear time, so untrusted patterns are safe.
 *
 * @throws {RangeError} if the date is invalid.
 * @example
 * formatDate(new Date(2026, 11, 25, 14, 5), 'DD/MM/YYYY HH:mm'); // '25/12/2026 14:05'
 * formatDate(new Date(2026, 11, 25, 14, 5), 'h:mm A [on] YYYY-MM-DD'); // '2:05 PM on 2026-12-25'
 */
export const formatDate = (
  date: Date,
  pattern: string,
  { utc = false }: DateOptions = {},
): string => {
  if (Number.isNaN(date.getTime())) throw new RangeError('formatDate: invalid date');
  const p = getParts(date, utc);
  const hour12 = p.hours % 12 || 12;
  const values = {
    YYYY: pad(p.year, 4),
    YY: pad(Math.abs(p.year) % 100),
    MM: pad(p.month + 1),
    M: String(p.month + 1),
    DD: pad(p.day),
    D: String(p.day),
    HH: pad(p.hours),
    H: String(p.hours),
    hh: pad(hour12),
    h: String(hour12),
    mm: pad(p.minutes),
    m: String(p.minutes),
    ss: pad(p.seconds),
    s: String(p.seconds),
    SSS: pad(p.milliseconds, 3),
    A: p.hours < 12 ? 'AM' : 'PM',
    a: p.hours < 12 ? 'am' : 'pm',
  };
  // `(?:]|$)` lets an unclosed `[` match to the end, so each `[` is scanned once (linear).
  return pattern.replace(
    /\[([^\]]*)(?:]|$)|YYYY|YY|MM|M|DD|D|HH|H|hh|h|mm|m|ss|s|SSS|A|a/g,
    (token, literal?: string) => literal ?? values[token as keyof typeof values],
  );
};
