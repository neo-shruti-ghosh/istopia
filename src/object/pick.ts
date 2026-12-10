/**
 * Creates a new object with only the given keys. Keys the object doesn't own are skipped
 * (inherited properties are never copied).
 *
 * @example
 * pick({ a: 1, b: 2, c: 3 }, ['a', 'c']); // { a: 1, c: 3 }
 */
export const pick = <T extends object, K extends keyof T>(obj: T, keys: readonly K[]): Pick<T, K> =>
  Object.fromEntries(
    keys.filter((key) => Object.hasOwn(obj, key)).map((key) => [key, obj[key]]),
  ) as Pick<T, K>;
