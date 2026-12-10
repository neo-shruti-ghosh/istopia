/**
 * Returns the last element of an array, or `undefined` if it is empty.
 * A trailing hole in a sparse array is read as `undefined`.
 *
 * @example
 * last([1, 2, 3]); // 3
 * last([]); // undefined
 */
export const last = <T>(array: readonly T[]): T | undefined => array.at(-1);
