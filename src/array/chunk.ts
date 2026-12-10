/**
 * Splits an array into groups of `size`. The last group holds the remainder.
 * Holes in sparse arrays are read as `undefined`.
 *
 * @throws {RangeError} if `size` is not a positive integer.
 * @example
 * chunk([1, 2, 3, 4, 5], 2); // [[1, 2], [3, 4], [5]]
 */
export const chunk = <T>(array: readonly T[], size: number): T[][] => {
  if (!Number.isInteger(size) || size < 1) {
    throw new RangeError(`chunk: size must be a positive integer, got ${size}`);
  }
  const items = Array.from(array);
  return Array.from({ length: Math.ceil(items.length / size) }, (_, i) =>
    items.slice(i * size, i * size + size),
  );
};
