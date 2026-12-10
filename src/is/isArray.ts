/**
 * Checks whether a value is an array.
 *
 * @example
 * isArray([1, 2]); // true
 * isArray('12'); // false
 */
export const isArray = (value: unknown): value is unknown[] => Array.isArray(value);
