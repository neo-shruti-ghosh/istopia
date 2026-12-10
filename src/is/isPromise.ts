/**
 * Checks whether a value is a native Promise or a promise-like object with
 * `then` and `catch` methods.
 *
 * @example
 * isPromise(Promise.resolve(1)); // true
 * isPromise({ then() {} }); // false (no catch)
 */
export const isPromise = (value: unknown): value is Promise<unknown> => {
  if (value instanceof Promise) return true;
  if ((typeof value !== 'object' && typeof value !== 'function') || value === null) return false;
  const candidate = value as { then?: unknown; catch?: unknown };
  return typeof candidate.then === 'function' && typeof candidate.catch === 'function';
};
