/**
 * Returns a new array without duplicates, keeping first occurrences in order.
 * Uses SameValueZero, so `NaN` is deduplicated and `0`/`-0` are equal.
 * Holes in sparse arrays are read as `undefined`.
 *
 * @example
 * unique([1, 2, 1, NaN, NaN]); // [1, 2, NaN]
 */
export const unique = <T>(array: readonly T[]): T[] => [...new Set(array)];
