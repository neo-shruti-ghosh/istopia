/**
 * Checks whether an object has its own property `key` (inherited keys like `toString` don't
 * count). Narrows `key` to `keyof T`, so `obj[key]` type-checks afterwards.
 * Works with null-prototype objects.
 *
 * @example
 * const prices = { apple: 1, pear: 2 };
 * const input: string = 'apple';
 * if (hasKey(prices, input)) prices[input]; // number
 * hasKey({}, 'toString'); // false
 */
export const hasKey = <T extends object>(obj: T, key: PropertyKey): key is keyof T =>
  Object.hasOwn(obj, key);
