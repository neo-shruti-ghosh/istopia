import { isObject } from '../is/isObject';
import { ownEnumerableKeys } from './ownEnumerableKeys';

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

const merge = (target: unknown, source: unknown): unknown => {
  if (!isObject(target) || !isObject(source)) return source;
  const keys = [...new Set([...ownEnumerableKeys(target), ...ownEnumerableKeys(source)])];
  // Object.fromEntries defines properties, so a "__proto__" key can't pollute prototypes.
  return Object.fromEntries(
    keys.map((key) => {
      if (!Object.hasOwn(source, key)) return [key, target[key]];
      if (!Object.hasOwn(target, key)) return [key, source[key]];
      return [key, merge(target[key], source[key])];
    }),
  );
};

/**
 * Deeply merges `source` into `target`, returning a new object (inputs are not modified).
 * Plain objects are merged recursively; everything else, including arrays, is replaced by
 * the source value. A source key set to `undefined` overwrites the target value. Values that
 * aren't merged are copied by reference, not cloned. Circular structures are not supported.
 *
 * @example
 * deepMerge({ a: { x: 1, y: 2 }, list: [1, 2] }, { a: { y: 3 }, list: [9] });
 * // { a: { x: 1, y: 3 }, list: [9] }
 */
export const deepMerge = <T extends object, S extends object>(
  target: T,
  source: S,
): DeepMerge<T, S> => merge(target, source) as DeepMerge<T, S>;
