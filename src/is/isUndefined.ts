/**
 * Checks whether a value is `undefined`.
 *
 * @example
 * isUndefined(undefined); // true
 * isUndefined(null); // false
 */
export const isUndefined = (value: unknown): value is undefined => value === undefined;
