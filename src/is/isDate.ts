/**
 * Checks whether a value is a valid `Date` (an Invalid Date returns `false`).
 *
 * @example
 * isDate(new Date()); // true
 * isDate(new Date('nope')); // false
 */
export const isDate = (value: unknown): value is Date =>
  value instanceof Date && !Number.isNaN(value.getTime());
