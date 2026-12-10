import { type DateOptions, fromParts, getParts } from './parts';

/**
 * Returns a new date `days` calendar days later (negative to go back), keeping the
 * wall-clock time across DST changes. With `{ utc: true }`, a day is always 24 hours.
 * Invalid dates stay invalid.
 *
 * @throws {RangeError} if `days` is not an integer.
 * @example
 * addDays(new Date(2026, 0, 30), 3); // Feb 2 2026
 */
export const addDays = (date: Date, days: number, { utc = false }: DateOptions = {}): Date => {
  if (!Number.isInteger(days)) {
    throw new RangeError(`addDays: days must be an integer, got ${days}`);
  }
  const parts = getParts(date, utc);
  return fromParts({ ...parts, day: parts.day + days }, utc);
};
