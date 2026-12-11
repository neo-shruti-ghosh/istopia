import { isObject } from '../is/isObject';
import { ownEnumerableKeys } from './ownEnumerableKeys';
import { createPairMap } from './pairMap';

type PlainObject = Record<PropertyKey, unknown>;

/** Result type of {@link deepMerge}: plain objects merge recursively, `S` wins otherwise. */
export type DeepMerge<T, S> = {
  [K in keyof T | keyof S]: K extends keyof S
    ? K extends keyof T
      ? T[K] extends PlainObject
        ? S[K] extends PlainObject
          ? DeepMerge<T[K], S[K]>
          : S[K]
        : S[K]
      : S[K]
    : K extends keyof T
      ? T[K]
      : never;
};

/**
 * Deeply merges `source` into `target`, returning a new object (inputs are not modified).
 * Plain objects are merged recursively; everything else, including arrays, is replaced by
 * the source value. A source key set to `undefined` overwrites the target value. Values that
 * aren't merged are copied by reference, not cloned. Works at any nesting depth (no
 * recursion, so no stack overflow). Circular inputs produce circular output: merging the
 * same pair of objects twice reuses the first result.
 *
 * @example
 * deepMerge({ a: { x: 1, y: 2 }, list: [1, 2] }, { a: { y: 3 }, list: [9] });
 * // { a: { x: 1, y: 3 }, list: [9] }
 */
export const deepMerge = <T extends object, S extends object>(
  target: T,
  source: S,
): DeepMerge<T, S> => {
  if (!isObject(target) || !isObject(source)) return source as DeepMerge<T, S>;

  // Result object per (target, source) pair: reused on repeat visits, so cycles terminate.
  const merged = createPairMap<PlainObject>();
  // Pairs whose result object exists but whose keys haven't been filled in yet. Using a
  // worklist instead of recursion keeps the call stack flat at any depth.
  const pending: [PlainObject, PlainObject, PlainObject][] = [];

  const resultFor = (t: PlainObject, s: PlainObject): PlainObject => {
    const existing = merged.get(t, s);
    if (existing) return existing;
    const out: PlainObject = {};
    merged.set(t, s, out);
    pending.push([out, t, s]);
    return out;
  };

  // Only own properties are read, so inherited getters (like `__proto__`) never run.
  const valueFor = (t: PlainObject, s: PlainObject, key: PropertyKey): unknown => {
    if (!Object.hasOwn(s, key)) return t[key];
    const sValue = s[key];
    if (!Object.hasOwn(t, key)) return sValue;
    const tValue = t[key];
    return isObject(tValue) && isObject(sValue) ? resultFor(tValue, sValue) : sValue;
  };

  const root = resultFor(target, source);
  for (let job = pending.pop(); job; job = pending.pop()) {
    const [out, t, s] = job;
    [...new Set([...ownEnumerableKeys(t), ...ownEnumerableKeys(s)])].forEach((key) => {
      // defineProperty (not assignment) so a "__proto__" key can't pollute prototypes.
      Object.defineProperty(out, key, {
        value: valueFor(t, s, key),
        writable: true,
        enumerable: true,
        configurable: true,
      });
    });
  }
  return root as DeepMerge<T, S>;
};
