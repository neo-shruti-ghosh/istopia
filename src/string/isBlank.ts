/**
 * Checks whether a string is empty or contains only whitespace.
 * Returns a plain boolean rather than a type guard, since narrowing `string` to `string`
 * would wrongly narrow the `else` branch to `never`.
 *
 * @example
 * isBlank('   '); // true
 * isBlank(' a '); // false
 */
export const isBlank = (str: string): boolean => str.trim() === '';
