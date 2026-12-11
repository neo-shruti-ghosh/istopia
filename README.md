# istopia

> Where every value knows exactly what it `is`.

Small, tree-shakeable TypeScript type guards and helpers for strings, numbers, arrays, and objects. Zero runtime dependencies, ESM + CJS, and fully typed.

- **Type guards**: every `is*` in the `is` category narrows with `value is T`
- **Pure**: inputs are never mutated
- **Tree-shakeable**: `sideEffects: false`, no top-level work, import only what you use
- **Edge cases handled on purpose**: `NaN`, null-prototype objects, sparse arrays, circular references, prototype pollution

## Install

```sh
npm install istopia
```

Requires Node.js 18 or newer.

## Quick usage

```ts
import { camelCase, deepMerge, get, isNumber, isObject, round } from 'istopia';

camelCase('XML http_request'); // 'xmlHttpRequest'
round(1.005, 2); // 1.01 (not 1.00)

const config = deepMerge({ server: { port: 80, host: 'localhost' } }, { server: { port: 8080 } });
// { server: { port: 8080, host: 'localhost' } }

// `get` returns `unknown`, so you narrow it with a guard instead of trusting a cast
const port = get(config, 'server.port');
if (isNumber(port)) port.toFixed(0);

isObject(Object.create(null)); // true
isObject(new Date()); // false
```

CommonJS works too:

```js
const { slugify } = require('istopia');
slugify('Crème Brûlée!'); // 'creme-brulee'
```

## API

### `is`: type guards

| Function         | Narrows to                                       | Notes                                                                       |
| ---------------- | ------------------------------------------------ | --------------------------------------------------------------------------- |
| `isString(v)`    | `string`                                         | Primitives only; `new String()` is `false`                                  |
| `isNumber(v)`    | `number`                                         | Excludes `NaN`; includes `±Infinity`                                        |
| `isBoolean(v)`   | `boolean`                                        |                                                                             |
| `isNull(v)`      | `null`                                           |                                                                             |
| `isUndefined(v)` | `undefined`                                      |                                                                             |
| `isNil(v)`       | `null \| undefined`                              |                                                                             |
| `isArray(v)`     | `unknown[]`                                      |                                                                             |
| `isObject(v)`    | `Record<PropertyKey, unknown>`                   | Plain objects only, including `Object.create(null)` and cross-realm objects |
| `isFunction(v)`  | `(...args: unknown[]) => unknown`                | Includes async functions, generators, and classes                           |
| `isDate(v)`      | `Date`                                           | Invalid Dates are `false`                                                   |
| `isEmpty(v)`     | `'' \| never[] \| {} \| Map<never,never> \| Set` | Only strings, arrays, plain objects, Maps, Sets; anything else is `false`   |
| `isPrimitive(v)` | `string \| number \| boolean \| bigint \| ...`   | `null` and `undefined` count as primitives                                  |
| `isPromise(v)`   | `Promise<unknown>`                               | Native promises or objects with `then` **and** `catch`                      |

### `string`

| Function                        | Example                                            |
| ------------------------------- | -------------------------------------------------- |
| `capitalize(str)`               | `'hello world'` → `'Hello world'` (rest unchanged) |
| `camelCase(str)`                | `'foo-bar_baz'` → `'fooBarBaz'`                    |
| `kebabCase(str)`                | `'XMLHttpRequest'` → `'xml-http-request'`          |
| `snakeCase(str)`                | `'helloWorld'` → `'hello_world'`                   |
| `truncate(str, max, omission?)` | `('Hello world', 8)` → `'Hello...'`                |
| `slugify(str)`                  | `'Crème brûlée!'` → `'creme-brulee'`               |
| `isBlank(str)`                  | `'  \t'` → `true`                                  |

### `number`

| Function                 | Example                                           |
| ------------------------ | ------------------------------------------------- |
| `clamp(n, min, max)`     | `(15, 0, 10)` → `10`                              |
| `inRange(n, start, end)` | `(5, 0, 5)` → `false` (end is exclusive)          |
| `round(n, precision?)`   | `(1.005, 2)` → `1.01`, `(1234, -2)` → `1200`      |
| `randomInt(min, max)`    | `(1, 6)` → an integer from 1 to 6, both inclusive |
| `isEven(n)`              | `(-2)` → `true`, `(2.5)` → `false`                |
| `isOdd(n)`               | `(-1)` → `true`, `(NaN)` → `false`                |

### `array`

| Function                                  | Example                                                                   |
| ----------------------------------------- | ------------------------------------------------------------------------- |
| `unique(arr)`                             | `[1, 1, NaN, NaN]` → `[1, NaN]`                                           |
| `chunk(arr, size)`                        | `([1, 2, 3], 2)` → `[[1, 2], [3]]`                                        |
| `compact(arr)`                            | `[0, 1, '', null, NaN, 2]` → `[1, 2]`                                     |
| `groupBy(arr, keyFn)`                     | `([1, 2, 3], n => n % 2 ? 'odd' : 'even')` → `{ odd: [1, 3], even: [2] }` |
| `partition(arr, predicate)`               | `([1, 2, 3], n => n > 1)` → `[[2, 3], [1]]` (narrows with type guards)    |
| `range(end)` / `range(start, end, step?)` | `range(1, 10, 3)` → `[1, 4, 7]`                                           |
| `last(arr)`                               | `[1, 2, 3]` → `3`                                                         |
| `shuffle(arr)`                            | `[1, 2, 3]` → e.g. `[2, 3, 1]`                                            |
| `contains(arr, value)`                    | `([1, NaN], NaN)` → `true`                                                |
| `containsAll(arr, items)`                 | `([1, 2, 3], [3, 1])` → `true` (every item present)                       |
| `containsAny(arr, items)`                 | `([1, 2, 3], [9, 3])` → `true` (at least one present)                     |
| `hasLength(arr, n)`                       | `(['a', 'b'], 2)` → `true`, narrows to `[string, string]`                 |

### `object`

| Function                    | Example                                                        |
| --------------------------- | -------------------------------------------------------------- |
| `pick(obj, keys)`           | `({ a: 1, b: 2 }, ['a'])` → `{ a: 1 }`                         |
| `omit(obj, keys)`           | `({ a: 1, b: 2 }, ['a'])` → `{ b: 2 }`                         |
| `isEqual(a, b)`             | `({ a: [NaN] }, { a: [NaN] })` → `true`                        |
| `deepClone(value)`          | Handles circular refs, Date, RegExp, Map, Set, and prototypes  |
| `deepMerge(target, source)` | `({ a: { x: 1 } }, { a: { y: 2 } })` → `{ a: { x: 1, y: 2 } }` |
| `get(obj, path, default?)`  | `({ a: [{ b: 1 }] }, 'a[0].b')` → `1`                          |
| `hasKey(obj, key)`          | `({ a: 1 }, 'a')` → `true`; own keys only, narrows `key`       |
| `hasValue(obj, value)`      | `({ a: 1, b: NaN }, NaN)` → `true`                             |

### `date`

Calendar functions use local time by default. Pass `{ utc: true }` as the last argument to use UTC.

| Function                           | Example                                                               |
| ---------------------------------- | --------------------------------------------------------------------- |
| `formatDate(date, pattern, opts?)` | `(d, 'DD/MM/YYYY h:mm A')` → `'25/12/2026 2:05 PM'`                   |
| `parseDate(str, pattern, opts?)`   | `('25/12/2026', 'DD/MM/YYYY')` → `Date`; `('31/02/2026', …)` → `null` |
| `toISODate(date, opts?)`           | `new Date(2026, 11, 31, 22)` → `'2026-12-31'`                         |
| `toTimestamp(date, unit?)`         | `(d, 's')` → `1767225600` (`'ms'` by default)                         |
| `fromTimestamp(n, unit?)`          | `(1767225600, 's')` → `Date` for 2026-01-01T00:00Z                    |
| `addDays(date, n, opts?)`          | `(Jan 30, 3)` → `Feb 2`; keeps wall-clock time across DST             |
| `addMonths(date, n, opts?)`        | `(Jan 31, 1)` → `Feb 28` (clamped to month end)                       |
| `addYears(date, n, opts?)`         | `(Feb 29 2024, 1)` → `Feb 28 2025`                                    |
| `diffInDays(end, start, opts?)`    | `(Jan 2 00:01, Jan 1 23:59)` → `1` (calendar days)                    |
| `startOfDay(date, opts?)`          | → same day at `00:00:00.000`                                          |
| `endOfDay(date, opts?)`            | → same day at `23:59:59.999`                                          |
| `isSameDay(a, b, opts?)`           | `(Jan 1 00:00, Jan 1 23:59)` → `true`                                 |
| `isBefore(date, other)`            | `(Jan 1, Jan 2)` → `true`                                             |
| `isAfter(date, other)`             | `(Jan 2, Jan 1)` → `true`                                             |
| `isLeapYear(yearOrDate, opts?)`    | `(2024)` → `true`, `(1900)` → `false`                                 |
| `daysInMonth(date, opts?)`         | `(Feb 2024)` → `29`                                                   |
| `isWeekend(date, opts?)`           | `(Sat Dec 12 2026)` → `true`                                          |

Format tokens: `YYYY` `YY` `MM` `M` `DD` `D` `HH` `H` `hh` `h` `mm` `m` `ss` `s` `SSS` `A` `a`, plus `[literal text]`. `parseDate` reads the same tokens except `YY`, 12-hour time, and AM/PM. Month and weekday names are not supported, so `MMM` is read as `MM` + `M`.

## Behavior notes

- **Sparse arrays**: array helpers read holes as `undefined`, the same way `Array.from` and spread do. `compact` drops them, and `deepClone` keeps them.
- **`isBlank`, `isEven`, `isOdd`** return plain `boolean`s, not type guards. A guard like `(s: string) => s is string` would narrow the `else` branch to `never`.
- **`isEqual`**: `NaN` equals `NaN` and `0` equals `-0`. Map keys and Set members are matched by identity, while Map values are compared deeply. Non-plain objects must share a prototype. Circular structures are equal when following them never reveals a difference.
- **`deepMerge`**: arrays and non-plain values from `source` replace the ones in `target`, and a source `undefined` overwrites. Unmerged values are shared by reference, not cloned. `__proto__` keys can't pollute prototypes. Circular input gives circular output, because merging the same pair of objects twice reuses the first result.
- **Any nesting depth**: `deepClone`, `isEqual`, and `deepMerge` use a worklist instead of recursion, so very deep input (for example hostile JSON) can't overflow the stack. They have been tested to 1,000,000 levels.
- **`get`** returns `unknown`. Narrow the result with the `is*` guards. Use an array path for keys that contain dots: `get(obj, ['a.b'])`. `__proto__`, `constructor`, and `prototype` are only read as own properties, so `get({}, '__proto__')` is `undefined`, not `Object.prototype`.
- **`contains`, `containsAll`, `containsAny`, `hasValue`** compare with SameValueZero, like `includes`: `NaN` matches `NaN`, and objects match by reference, not deeply. `containsAll` and `containsAny` build a `Set`, so they run in O(n + m).
- **Dates**: inputs are never mutated. Functions that return a `Date` pass invalid dates through as invalid dates. Boolean checks return `false` and number results return `NaN`. `formatDate` and `toISODate` throw a `RangeError` instead. `parseDate` returns `null` for impossible values such as Feb 30 or a local time skipped by DST.
- **Date patterns** are safe to take from users. `formatDate` and `parseDate` run in linear time, and literal text is escaped. An unclosed `[` makes the rest of the pattern literal. In `parseDate`, single-letter tokens are greedy, so `'DM'` reads `'112'` as day 11, month 2. A pattern too large for the regex engine throws a `RangeError`.
- **`randomInt` and `shuffle`** use `Math.random`, so they are not deterministic and not cryptographically secure.
- **`range` size limit**: `range` throws a `RangeError` instead of building more than 10,000,000 items (about 80 MB). The check runs before anything is allocated, so huge or untrusted arguments can't crash the process with an out-of-memory error.
- **Errors**: invalid arguments throw a `RangeError`, for example `chunk(arr, 0)`, `clamp(n, 10, 0)`, `range(0, 5, 0)`, or `round(n, 1.5)`.

## License

MIT
