/**
 * Groups array items by the key returned from `keyFn`. The result is a null-prototype
 * object, so keys like `"__proto__"` or `"constructor"` are safe. Holes in sparse arrays
 * are read as `undefined`.
 *
 * @example
 * groupBy([1, 2, 3, 4], (n) => (n % 2 ? 'odd' : 'even'));
 * // { odd: [1, 3], even: [2, 4] }
 */
export const groupBy = <T, K extends PropertyKey>(
  array: readonly T[],
  keyFn: (item: T, index: number) => K,
): Partial<Record<K, T[]>> =>
  Array.from(array).reduce<Partial<Record<K, T[]>>>(
    (groups, item, index) => {
      const key = keyFn(item, index);
      groups[key] = [...(groups[key] ?? []), item];
      return groups;
    },
    Object.create(null) as Partial<Record<K, T[]>>,
  );
