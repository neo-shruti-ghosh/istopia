/**
 * Checks whether an array contains a value, using SameValueZero like `Array.prototype.includes`:
 * `NaN` matches `NaN`, `0` matches `-0`, and objects match by reference.
 * This is a single scan that stops at the first match, which is the fastest option for one
 * lookup. To check many values against the same array, build a `Set` once instead.
 * Holes in sparse arrays are read as `undefined`.
 *
 * @example
 * contains([1, 2, NaN], NaN); // true
 * contains([{ a: 1 }], { a: 1 }); // false (different reference)
 */
export const contains = <T>(array: readonly T[], value: unknown): boolean =>
  (array as readonly unknown[]).includes(value);
