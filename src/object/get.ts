// Reading these through the prototype chain hands out Object.prototype or Function, which a
// caller could then write to (prototype pollution). They are only read as own properties.
const isUnsafeInherited = (obj: unknown, key: PropertyKey): boolean =>
  (key === '__proto__' || key === 'constructor' || key === 'prototype') &&
  !Object.hasOwn(obj as object, key);

/**
 * Safely reads a nested value by path, returning `defaultValue` when the result is
 * `undefined` or any step along the way is `null`/`undefined`. Never throws.
 * Paths are dot/bracket strings (`'a.b[0].c'`) or arrays of keys (for keys containing dots).
 * Returns `unknown`: narrow it with the `is*` guards.
 * `__proto__`, `constructor`, and `prototype` resolve only as own properties, so untrusted
 * paths can't reach `Object.prototype` or `Function`.
 *
 * @example
 * get({ a: { b: [{ c: 1 }] } }, 'a.b[0].c'); // 1
 * get({ a: null }, 'a.b.c', 'fallback'); // 'fallback'
 * get({ 'x.y': 1 }, ['x.y']); // 1
 */
export const get = (
  obj: unknown,
  path: string | readonly PropertyKey[],
  defaultValue?: unknown,
): unknown => {
  const keys = typeof path === 'string' ? (path.match(/[^.[\]]+/g) ?? []) : path;
  const result = keys.reduce<unknown>(
    (current, key) =>
      current === null || current === undefined || isUnsafeInherited(current, key)
        ? undefined
        : (current as Record<PropertyKey, unknown>)[key],
    obj,
  );
  return result === undefined ? defaultValue : result;
};
