import { addMonths } from './addMonths';
import type { DateOptions } from './parts';

/**
 * Returns a new date `years` years later (negative to go back). Feb 29 becomes Feb 28 in
 * non-leap years. Time of day is kept. Invalid dates stay invalid.
 *
 * @throws {RangeError} if `years` is not an integer.
 * @example
 * addYears(new Date(2024, 1, 29), 1); // Feb 28 2025
 */
export const addYears = (date: Date, years: number, options: DateOptions = {}): Date => {
  if (!Number.isInteger(years)) {
    throw new RangeError(`addYears: years must be an integer, got ${years}`);
  }
  return addMonths(date, years * 12, options);
};
