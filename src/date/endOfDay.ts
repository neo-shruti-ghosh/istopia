import { type DateOptions, fromParts, getParts } from './parts';

/**
 * Returns a new date set to 23:59:59.999 on the same day, in local time (or UTC).
 *
 * @example
 * endOfDay(new Date(2026, 4, 5, 13, 45)); // May 5 2026, 23:59:59.999
 */
export const endOfDay = (date: Date, { utc = false }: DateOptions = {}): Date =>
  fromParts(
    { ...getParts(date, utc), hours: 23, minutes: 59, seconds: 59, milliseconds: 999 },
    utc,
  );
