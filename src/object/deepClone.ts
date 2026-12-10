import { ownEnumerableKeys } from './ownEnumerableKeys';

// Containers are registered in `seen` before their children are cloned, so circular
// references resolve to the clone instead of recursing forever.
const clone = (value: unknown, seen: Map<object, unknown>): unknown => {
  if (typeof value !== 'object' || value === null) return value;
  if (seen.has(value)) return seen.get(value);
  if (value instanceof Date) return new Date(value.getTime());
  if (value instanceof RegExp) return new RegExp(value.source, value.flags);
  if (value instanceof Map) {
    const out = new Map<unknown, unknown>();
    seen.set(value, out);
    value.forEach((v, k) => out.set(clone(k, seen), clone(v, seen)));
    return out;
  }
  if (value instanceof Set) {
    const out = new Set<unknown>();
    seen.set(value, out);
    value.forEach((v) => out.add(clone(v, seen)));
    return out;
  }
  if (Array.isArray(value)) {
    // forEach skips holes, so sparse arrays stay sparse.
    const out: unknown[] = new Array<unknown>(value.length);
    seen.set(value, out);
    value.forEach((v, i) => {
      out[i] = clone(v, seen);
    });
    return out;
  }
  const out = Object.create(Object.getPrototypeOf(value) as object | null) as object;
  seen.set(value, out);
  ownEnumerableKeys(value).forEach((key) => {
    // defineProperty (not assignment) so a "__proto__" key can't change the prototype.
    Object.defineProperty(out, key, {
      value: clone((value as Record<PropertyKey, unknown>)[key], seen),
      writable: true,
      enumerable: true,
      configurable: true,
    });
  });
  return out;
};

/**
 * Deeply clones a value. Supports plain objects, arrays (holes preserved), Date, RegExp,
 * Map, Set, and class instances (prototype preserved, own enumerable props copied).
 * Circular references are reproduced in the clone. Functions are copied by reference.
 *
 * @example
 * const original = { a: [1, { b: 2 }], d: new Date() };
 * const copy = deepClone(original);
 * copy.a === original.a; // false
 */
export const deepClone = <T>(value: T): T => clone(value, new Map()) as T;
