/**
 * Checks whether a value is a primitive: string, number (including `NaN`), boolean,
 * bigint, symbol, `null`, or `undefined`.
 *
 * @example
 * isPrimitive('a'); // true
 * isPrimitive({}); // false
 */
export const isPrimitive = (
  value: unknown,
): value is string | number | boolean | bigint | symbol | null | undefined =>
  value === null || (typeof value !== 'object' && typeof value !== 'function');
