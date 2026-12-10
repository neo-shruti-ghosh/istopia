/**
 * Checks whether a value is callable (functions, arrow functions, async functions, classes).
 *
 * @example
 * isFunction(() => 1); // true
 * isFunction({}); // false
 */
export const isFunction = (value: unknown): value is (...args: unknown[]) => unknown =>
  typeof value === 'function';
