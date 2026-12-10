/**
 * Checks whether at least one item of `items` is present in `array`.
 * Compares with SameValueZero (`NaN` matches `NaN`, objects by reference). It builds a `Set`
 * from `array`, so the cost is O(n + m) rather than O(n * m).
 * An empty `items` returns `false`. Holes in sparse arrays are read as `undefined`.
 *
 * @example
 * containsAny([1, 2, 3], [9, 3]); // true
 * containsAny([1, 2, 3], [8, 9]); // false
 */
export const containsAny = <T>(array: readonly T[], items: readonly unknown[]): boolean => {
  const present = new Set<unknown>(array);
  return Array.from(items).some((item) => present.has(item));
};
