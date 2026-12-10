/**
 * Checks whether a number is an even integer. Fractions, `NaN`, and `±Infinity` return `false`.
 *
 * @example
 * isEven(4); // true
 * isEven(-2); // true
 * isEven(2.5); // false
 */
export const isEven = (value: number): boolean => Number.isInteger(value) && value % 2 === 0;
