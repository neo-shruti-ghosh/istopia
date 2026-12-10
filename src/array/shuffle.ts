/**
 * Returns a new array with the items in random order (uniform, via random sort keys and
 * `Math.random`; not cryptographically secure). The input is not modified.
 * Holes in sparse arrays are read as `undefined`.
 *
 * @example
 * shuffle([1, 2, 3]); // e.g. [2, 3, 1]
 */
export const shuffle = <T>(array: readonly T[]): T[] =>
  Array.from(array, (item) => ({ item, key: Math.random() }))
    .sort((a, b) => a.key - b.key)
    .map(({ item }) => item);
