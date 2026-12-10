type Falsy = false | null | undefined | 0 | 0n | '';

/**
 * Returns a new array with all falsy values removed:
 * `false`, `null`, `undefined`, `0`, `-0`, `0n`, `''`, `NaN`, and holes in sparse arrays.
 *
 * @example
 * compact([0, 1, false, 2, '', 3, null, NaN]); // [1, 2, 3]
 */
export const compact = <T>(array: readonly T[]): Exclude<T, Falsy>[] =>
  array.filter((item): item is Exclude<T, Falsy> => Boolean(item));
