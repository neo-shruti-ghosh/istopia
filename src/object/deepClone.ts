import { ownEnumerableKeys } from './ownEnumerableKeys';

/**
 * Deeply clones a value. Supports plain objects, arrays (holes preserved), Date, RegExp,
 * Map, Set, and class instances (prototype preserved, own enumerable props copied).
 * Circular and shared references are reproduced in the clone. Functions are copied by
 * reference. Works at any nesting depth (no recursion, so no stack overflow).
 *
 * @example
 * const original = { a: [1, { b: 2 }], d: new Date() };
 * const copy = deepClone(original);
 * copy.a === original.a; // false
 */
export const deepClone = <T>(value: T): T => {
  const seen = new Map<object, unknown>();
  // Deferred work that fills in a container's children. Using a worklist instead of
  // recursion keeps the call stack flat however deeply the input is nested.
  const pending: (() => void)[] = [];

  // Returns the clone of `source` right away, as an empty shell for containers. The shell is
  // registered in `seen` before its children are scheduled, so circular references resolve
  // to it. Never calls itself directly; only the scheduled tasks do.
  const cloneShell = (source: unknown): unknown => {
    if (typeof source !== 'object' || source === null) return source;
    if (seen.has(source)) return seen.get(source);
    if (source instanceof Date) {
      const out = new Date(source.getTime());
      seen.set(source, out);
      return out;
    }
    if (source instanceof RegExp) {
      const out = new RegExp(source.source, source.flags);
      seen.set(source, out);
      return out;
    }
    if (source instanceof Map) {
      const out = new Map<unknown, unknown>();
      seen.set(source, out);
      pending.push(() => {
        source.forEach((v, k) => out.set(cloneShell(k), cloneShell(v)));
      });
      return out;
    }
    if (source instanceof Set) {
      const out = new Set<unknown>();
      seen.set(source, out);
      pending.push(() => {
        source.forEach((v) => out.add(cloneShell(v)));
      });
      return out;
    }
    if (Array.isArray(source)) {
      const out: unknown[] = new Array<unknown>(source.length);
      seen.set(source, out);
      pending.push(() => {
        // forEach skips holes, so sparse arrays stay sparse.
        source.forEach((v, i) => {
          out[i] = cloneShell(v);
        });
      });
      return out;
    }
    const out = Object.create(Object.getPrototypeOf(source) as object | null) as object;
    seen.set(source, out);
    pending.push(() => {
      ownEnumerableKeys(source).forEach((key) => {
        // defineProperty (not assignment) so a "__proto__" key can't change the prototype.
        Object.defineProperty(out, key, {
          value: cloneShell((source as Record<PropertyKey, unknown>)[key]),
          writable: true,
          enumerable: true,
          configurable: true,
        });
      });
    });
    return out;
  };

  const result = cloneShell(value);
  for (let task = pending.pop(); task; task = pending.pop()) task();
  return result as T;
};
