import { type DateOptions, fromParts, getParts, monthLength } from './parts';

/**
 * Returns a new date `months` months later (negative to go back). If the day doesn't exist
 * in the target month, it is clamped to the last day: Jan 31 + 1 month is Feb 28 (or 29).
 * Time of day is kept. Invalid dates stay invalid.
 *
 * @throws {RangeError} if `months` is not an integer.
 * @example
 * addMonths(new Date(2026, 0, 31), 1); // Feb 28 2026
 * addMonths(new Date(2026, 0, 15), -2); // Nov 15 2025
 */
export const addMonths = (date: Date, months: number, { utc = false }: DateOptions = {}): Date => {
  if (!Number.isInteger(months)) {
    throw new RangeError(`addMonths: months must be an integer, got ${months}`);
  }
  const parts = getParts(date, utc);
  const total = parts.month + months;
  const year = parts.year + Math.floor(total / 12);
  const month = ((total % 12) + 12) % 12;
  return fromParts(
    { ...parts, year, month, day: Math.min(parts.day, monthLength(year, month)) },
    utc,
  );
};
