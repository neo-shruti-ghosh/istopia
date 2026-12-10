import { type DateOptions, getParts, monthLength } from './parts';

/**
 * Returns the number of days in the date's month, in local time (or UTC).
 * Invalid dates return `NaN`.
 *
 * @example
 * daysInMonth(new Date(2024, 1, 10)); // 29
 * daysInMonth(new Date(2026, 3, 1)); // 30
 */
export const daysInMonth = (date: Date, { utc = false }: DateOptions = {}): number => {
  const { year, month } = getParts(date, utc);
  return monthLength(year, month);
};
