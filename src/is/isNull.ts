/**
 * Checks whether a value is `null`.
 *
 * @example
 * isNull(null); // true
 * isNull(undefined); // false
 */
export const isNull = (value: unknown): value is null => value === null;
