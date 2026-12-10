/** A tuple of `N` items of type `T`; falls back to `T[]` when `N` is not a literal. */
export type Tuple<T, N extends number, Acc extends T[] = []> = number extends N
  ? T[]
  : `${N}` extends `-${string}` | `${string}.${string}`
    ? never
    : Acc['length'] extends N
      ? Acc
      : Tuple<T, N, [...Acc, T]>;

/**
 * Checks whether an array has exactly `length` items. With a literal length, it narrows the
 * array to a tuple, so destructured items are not `T | undefined`.
 *
 * @example
 * const parts = 'a:b'.split(':');
 * if (hasLength(parts, 2)) {
 *   const [key, value] = parts; // both typed `string`
 * }
 */
export const hasLength = <T, N extends number>(
  array: readonly T[],
  length: N,
): array is Tuple<T, N> => array.length === length;
