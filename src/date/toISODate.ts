import { formatDate } from './formatDate';
import type { DateOptions } from './parts';

/**
 * Formats a date as `YYYY-MM-DD` in local time (or UTC with `{ utc: true }`).
 * Unlike `toISOString().slice(0, 10)`, the default gives the date on the user's clock.
 *
 * @throws {RangeError} if the date is invalid.
 * @example
 * toISODate(new Date(2026, 11, 31, 22)); // '2026-12-31'
 * toISODate(new Date(2026, 11, 31, 22), { utc: true }); // '2027-01-01' in UTC-5
 */
export const toISODate = (date: Date, options: DateOptions = {}): string =>
  formatDate(date, 'YYYY-MM-DD', options);
