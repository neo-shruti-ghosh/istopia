/**
 * Checks whether a value is a plain object: created by `{}`, `new Object()`, or
 * `Object.create(null)`. Arrays, class instances, Dates, Maps, etc. are excluded.
 * Works across realms (e.g. iframes).
 *
 * @example
 * isObject({ a: 1 }); // true
 * isObject(Object.create(null)); // true
 * isObject(new Date()); // false
 */
export const isObject = (value: unknown): value is Record<PropertyKey, unknown> => {
  if (typeof value !== 'object' || value === null) return false;
  const proto: unknown = Object.getPrototypeOf(value);
  return proto === null || Object.getPrototypeOf(proto) === null;
};
