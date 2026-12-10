/**
 * Checks whether a value is a string primitive.
 *
 * @example
 * isString('hi'); // true
 * isString(new String('hi')); // false
 */
export const isString = (value: unknown): value is string => typeof value === 'string';
