/**
 * Checks whether a value is a boolean primitive.
 *
 * @example
 * isBoolean(false); // true
 * isBoolean(0); // false
 */
export const isBoolean = (value: unknown): value is boolean => typeof value === 'boolean';
