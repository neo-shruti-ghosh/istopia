import { isObject } from './isObject';

/**
 * Checks whether a string, array, plain object, Map, or Set is empty.
 * Any other value (including `null` and `undefined`) returns `false`.
 * Sparse arrays are judged by `length`; plain objects by own keys (including symbols).
 *
 * @example
 * isEmpty(''); // true
 * isEmpty({}); // true
 * isEmpty(new Map([[1, 2]])); // false
 * isEmpty(null); // false
 */
export const isEmpty = (
  value: unknown,
): value is '' | never[] | Record<PropertyKey, never> | Map<never, never> | Set<never> => {
  if (typeof value === 'string' || Array.isArray(value)) return value.length === 0;
  if (value instanceof Map || value instanceof Set) return value.size === 0;
  if (isObject(value)) return Reflect.ownKeys(value).length === 0;
  return false;
};
