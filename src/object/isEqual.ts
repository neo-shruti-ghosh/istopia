import { isObject } from '../is/isObject';
import { ownEnumerableKeys } from './ownEnumerableKeys';
import { type PairMap, createPairMap } from './pairMap';

type Indexable = Record<PropertyKey, unknown>;
type Pair = [unknown, unknown];

// Compares one pair shallowly and pushes the child pairs that still need comparing onto
// `pending`. Returns `false` on a mismatch. `visited` records pairs already being compared:
// meeting one again (a cycle, or a shared reference) adds nothing new, so it matches.
const comparePair = (a: unknown, b: unknown, visited: PairMap<true>, pending: Pair[]): boolean => {
  if (a === b || Object.is(a, b)) return true;
  if (typeof a !== 'object' || typeof b !== 'object' || a === null || b === null) return false;
  if (visited.get(a, b)) return true;
  visited.set(a, b, true);

  const bothPlain = isObject(a) && isObject(b);
  if (!bothPlain && Object.getPrototypeOf(a) !== Object.getPrototypeOf(b)) return false;
  // From here on, `a` and `b` share a prototype (or are both plain objects).

  if (a instanceof Date) return Object.is(a.getTime(), (b as Date).getTime());
  if (a instanceof RegExp) {
    return a.source === (b as RegExp).source && a.flags === (b as RegExp).flags;
  }
  if (a instanceof Map) {
    const other = b as Map<unknown, unknown>;
    if (a.size !== other.size || ![...a.keys()].every((k) => other.has(k))) return false;
    a.forEach((v, k) => pending.push([v, other.get(k)]));
    return true;
  }
  if (a instanceof Set) {
    const other = b as Set<unknown>;
    return a.size === other.size && [...a].every((v) => other.has(v));
  }
  if (Array.isArray(a)) {
    const other = b as unknown[];
    if (a.length !== other.length) return false;
    // Array.from (not forEach) so holes are read as `undefined`.
    Array.from(a).forEach((v, i) => pending.push([v, other[i]]));
    return true;
  }
  const keysA = ownEnumerableKeys(a);
  const keysMatch =
    keysA.length === ownEnumerableKeys(b).length &&
    keysA.every((key) => Object.prototype.propertyIsEnumerable.call(b, key));
  if (!keysMatch) return false;
  keysA.forEach((key) => pending.push([(a as Indexable)[key], (b as Indexable)[key]]));
  return true;
};

/**
 * Deeply compares two values.
 * - Primitives: SameValueZero (`NaN` equals `NaN`, `0` equals `-0`).
 * - Dates by timestamp, RegExps by source and flags.
 * - Arrays element-wise (holes read as `undefined`).
 * - Maps: same keys (by identity) with deeply equal values. Sets: same members (by identity).
 * - Objects: same own enumerable keys (including symbols) with deeply equal values, and the
 *   same prototype. Plain objects match regardless of prototype (`{}` vs `Object.create(null)`).
 * - Circular references are supported: structures are equal if no difference can be found by
 *   following them. Functions compare by reference.
 * - Works at any nesting depth (no recursion, so no stack overflow).
 *
 * @example
 * isEqual({ a: [1, { b: NaN }] }, { a: [1, { b: NaN }] }); // true
 * isEqual(new Date(0), new Date(1)); // false
 */
export const isEqual = (a: unknown, b: unknown): boolean => {
  const visited = createPairMap<true>();
  // A worklist instead of recursion keeps the call stack flat at any depth.
  const pending: Pair[] = [[a, b]];
  for (let pair = pending.pop(); pair; pair = pending.pop()) {
    if (!comparePair(pair[0], pair[1], visited, pending)) return false;
  }
  return true;
};
