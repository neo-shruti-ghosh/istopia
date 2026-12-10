import { type DateOptions, getParts } from './parts';

/**
 * Checks whether a year is a leap year. Pass a year number, or a date (its year is read in
 * local time, or UTC with `{ utc: true }`). Non-integers and invalid dates return `false`.
 *
 * @example
 * isLeapYear(2024); // true
 * isLeapYear(1900); // false
 * isLeapYear(new Date(2000, 5, 1)); // true
 */
export const isLeapYear = (
  yearOrDate: number | Date,
  { utc = false }: DateOptions = {},
): boolean => {
  const year = typeof yearOrDate === 'number' ? yearOrDate : getParts(yearOrDate, utc).year;
  return Number.isInteger(year) && ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0);
};
