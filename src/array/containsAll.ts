/**
 * Checks whether every item of `items` is present in `array` (order and duplicates don't matter).
 * Compares with SameValueZero (`NaN` matches `NaN`, objects by reference). It builds a `Set`
 * from `array`, so the cost is O(n + m) rather than O(n * m).
 * An empty `items` returns `true`. Holes in sparse arrays are read as `undefined`.
 *
 * @example
 * containsAll([1, 2, 3], [3, 1]); // true
 * containsAll([1, 2, 3], [1, 4]); // false
 */
export const containsAll = <T>(array: readonly T[], items: readonly unknown[]): boolean => {
  const present = new Set<unknown>(array);
  return Array.from(items).every((item) => present.has(item));
};
