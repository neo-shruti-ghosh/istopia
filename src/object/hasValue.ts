import { ownEnumerableKeys } from './ownEnumerableKeys';

/**
 * Checks whether any own enumerable property (including symbol keys) holds `value`.
 * Compares with SameValueZero: `NaN` matches `NaN`, objects match by reference. Shallow only.
 *
 * @example
 * hasValue({ a: 1, b: 2 }, 2); // true
 * hasValue({ a: { x: 1 } }, { x: 1 }); // false (different reference)
 */
export const hasValue = (obj: object, value: unknown): boolean =>
  ownEnumerableKeys(obj).some((key) => {
    const current = (obj as Record<PropertyKey, unknown>)[key];
    return current === value || (Number.isNaN(current) && Number.isNaN(value));
  });
