/**
 * Splits an array into `[passing, failing]` based on a predicate.
 * When the predicate is a type guard, both halves are narrowed.
 * Holes in sparse arrays are read as `undefined`.
 *
 * @example
 * partition([1, 2, 3, 4], (n) => n > 2); // [[3, 4], [1, 2]]
 * partition([1, 'a', 2], isNumber); // [[1, 2], ['a']] typed as [number[], string[]]
 */
export function partition<T, U extends T>(
  array: readonly T[],
  predicate: (item: T, index: number) => item is U,
): [U[], Exclude<T, U>[]];
export function partition<T>(
  array: readonly T[],
  predicate: (item: T, index: number) => boolean,
): [T[], T[]];
export function partition<T>(
  array: readonly T[],
  predicate: (item: T, index: number) => boolean,
): [T[], T[]] {
  return Array.from(array).reduce<[T[], T[]]>(
    ([pass, fail], item, index) =>
      predicate(item, index) ? [[...pass, item], fail] : [pass, [...fail, item]],
    [[], []],
  );
}
