import { type DateOptions, getParts } from './parts';

/**
 * Checks whether two dates fall on the same calendar day, in local time (or UTC).
 * Invalid dates return `false`.
 *
 * @example
 * isSameDay(new Date(2026, 0, 1, 0, 0), new Date(2026, 0, 1, 23, 59)); // true
 */
export const isSameDay = (a: Date, b: Date, { utc = false }: DateOptions = {}): boolean => {
  const pa = getParts(a, utc);
  const pb = getParts(b, utc);
  return pa.year === pb.year && pa.month === pb.month && pa.day === pb.day;
};
