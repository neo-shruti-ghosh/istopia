import { type DateOptions, fromParts, getParts } from './parts';

/**
 * Returns a new date set to 00:00:00.000 on the same day, in local time (or UTC).
 *
 * @example
 * startOfDay(new Date(2026, 4, 5, 13, 45)); // May 5 2026, 00:00:00.000
 */
export const startOfDay = (date: Date, { utc = false }: DateOptions = {}): Date =>
  fromParts({ ...getParts(date, utc), hours: 0, minutes: 0, seconds: 0, milliseconds: 0 }, utc);
