// Internal (not exported from the package): own enumerable string and symbol keys,
// i.e. exactly what object spread copies.
export const ownEnumerableKeys = (obj: object): PropertyKey[] =>
  Reflect.ownKeys(obj).filter((key) => Object.prototype.propertyIsEnumerable.call(obj, key));
