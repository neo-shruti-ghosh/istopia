import { ownEnumerableKeys } from './ownEnumerableKeys';

/**
 * Creates a new object with every own enumerable key (including symbols) except the given ones.
 *
 * @example
 * omit({ a: 1, b: 2, c: 3 }, ['b']); // { a: 1, c: 3 }
 */
export const omit = <T extends object, K extends keyof T>(
  obj: T,
  keys: readonly K[],
): Omit<T, K> => {
  // Numeric keys are stored as strings, so normalize before comparing.
  const excluded = new Set<PropertyKey>(
    keys.map((key) => (typeof key === 'number' ? String(key) : key)),
  );
  return Object.fromEntries(
    ownEnumerableKeys(obj)
      .filter((key) => !excluded.has(key))
      .map((key) => [key, (obj as Record<PropertyKey, unknown>)[key]]),
  ) as Omit<T, K>;
};
