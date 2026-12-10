/**
 * Checks whether a value is a number primitive. `NaN` is excluded; `Infinity` is included.
 *
 * @example
 * isNumber(42); // true
 * isNumber(NaN); // false
 */
export const isNumber = (value: unknown): value is number =>
  typeof value === 'number' && !Number.isNaN(value);
