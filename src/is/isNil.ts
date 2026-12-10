/**
 * Checks whether a value is `null` or `undefined`.
 *
 * @example
 * isNil(null); // true
 * isNil(0); // false
 */
export const isNil = (value: unknown): value is null | undefined =>
  value === null || value === undefined;
