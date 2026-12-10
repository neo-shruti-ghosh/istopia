/**
 * Checks whether a number is an odd integer. Fractions, `NaN`, and `±Infinity` return `false`.
 *
 * @example
 * isOdd(3); // true
 * isOdd(-1); // true
 * isOdd(1.5); // false
 */
export const isOdd = (value: number): boolean =>
  Number.isInteger(value) && Math.abs(value % 2) === 1;
