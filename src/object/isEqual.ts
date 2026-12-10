import { isObject } from '../is/isObject';
import { ownEnumerableKeys } from './ownEnumerableKeys';

type Indexable = Record<PropertyKey, unknown>;

// `stack` maps each object on the current comparison path to its counterpart, so circular
// structures terminate. Entries are removed on the way out so siblings are compared fresh.
const equal = (a: unknown, b: unknown, stack: Map<object, object>): boolean => {
  if (a === b || Object.is(a, b)) return true;
  if (typeof a !== 'object' || typeof b !== 'object' || a === null || b === null) return false;
  if (stack.has(a)) return stack.get(a) === b;
  const bothPlain = isObject(a) && isObject(b);
  if (!bothPlain && Object.getPrototypeOf(a) !== Object.getPrototypeOf(b)) return false;
  stack.set(a, b);
  const result = compareObjects(a, b, stack);
  stack.delete(a);
  return result;
};

// `a` and `b` share a prototype here (or are both plain objects).
const compareObjects = (a: object, b: object, stack: Map<object, object>): boolean => {
  if (a instanceof Date) return Object.is(a.getTime(), (b as Date).getTime());
  if (a instanceof RegExp) {
    return a.source === (b as RegExp).source && a.flags === (b as RegExp).flags;
  }
  if (a instanceof Map) {
    const other = b as Map<unknown, unknown>;
    return (
      a.size === other.size &&
      [...a].every(([k, v]) => other.has(k) && equal(v, other.get(k), stack))
    );
  }
  if (a instanceof Set) {
    const other = b as Set<unknown>;
    return a.size === other.size && [...a].every((v) => other.has(v));
  }
  if (Array.isArray(a)) {
    const other = b as unknown[];
    return a.length === other.length && Array.from(a).every((v, i) => equal(v, other[i], stack));
  }
  const keysA = ownEnumerableKeys(a);
  return (
    keysA.length === ownEnumerableKeys(b).length &&
    keysA.every(
      (key) =>
        Object.prototype.propertyIsEnumerable.call(b, key) &&
        equal((a as Indexable)[key], (b as Indexable)[key], stack),
    )
  );
};

/**
 * Deeply compares two values.
 * - Primitives: SameValueZero (`NaN` equals `NaN`, `0` equals `-0`).
 * - Dates by timestamp, RegExps by source and flags.
 * - Arrays element-wise (holes read as `undefined`).
 * - Maps: same keys (by identity) with deeply equal values. Sets: same members (by identity).
 * - Objects: same own enumerable keys (including symbols) with deeply equal values, and the
 *   same prototype. Plain objects match regardless of prototype (`{}` vs `Object.create(null)`).
 * - Circular references are supported. Functions compare by reference.
 *
 * @example
 * isEqual({ a: [1, { b: NaN }] }, { a: [1, { b: NaN }] }); // true
 * isEqual(new Date(0), new Date(1)); // false
 */
export const isEqual = (a: unknown, b: unknown): boolean => equal(a, b, new Map());
