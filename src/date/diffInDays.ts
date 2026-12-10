import { type DateOptions, fromParts, getParts } from './parts';

// Calendar day number, computed in UTC so DST's 23/25-hour days still count as one.
const dayNumber = (date: Date, utc: boolean): number =>
  fromParts(
    { ...getParts(date, utc), hours: 0, minutes: 0, seconds: 0, milliseconds: 0 },
    true,
  ).getTime() / 86_400_000;

/**
 * Returns the number of calendar days from `start` to `end` (negative if `end` is earlier).
 * Time of day is ignored, so 23:59 to 00:01 the next day is 1. Invalid dates give `NaN`.
 *
 * @example
 * diffInDays(new Date(2026, 0, 11), new Date(2026, 0, 1)); // 10
 * diffInDays(new Date(2026, 0, 2, 0, 1), new Date(2026, 0, 1, 23, 59)); // 1
 */
export const diffInDays = (end: Date, start: Date, { utc = false }: DateOptions = {}): number =>
  dayNumber(end, utc) - dayNumber(start, utc);
