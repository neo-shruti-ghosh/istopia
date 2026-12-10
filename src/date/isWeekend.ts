import type { DateOptions } from './parts';

/**
 * Checks whether a date falls on a Saturday or Sunday, in local time (or UTC).
 * Invalid dates return `false`.
 *
 * @example
 * isWeekend(new Date(2026, 11, 12)); // true (Saturday)
 * isWeekend(new Date(2026, 11, 14)); // false (Monday)
 */
export const isWeekend = (date: Date, { utc = false }: DateOptions = {}): boolean => {
  const weekday = utc ? date.getUTCDay() : date.getDay();
  return weekday === 0 || weekday === 6;
};
