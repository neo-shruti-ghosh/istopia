import { type DateOptions, type DateParts, fromParts, getParts } from './parts';

const FIELDS: Partial<Record<string, { digits: string; key: keyof DateParts }>> = {
  YYYY: { digits: '\\d{4}', key: 'year' },
  MM: { digits: '\\d{2}', key: 'month' },
  M: { digits: '\\d{1,2}', key: 'month' },
  DD: { digits: '\\d{2}', key: 'day' },
  D: { digits: '\\d{1,2}', key: 'day' },
  HH: { digits: '\\d{2}', key: 'hours' },
  H: { digits: '\\d{1,2}', key: 'hours' },
  mm: { digits: '\\d{2}', key: 'minutes' },
  m: { digits: '\\d{1,2}', key: 'minutes' },
  ss: { digits: '\\d{2}', key: 'seconds' },
  s: { digits: '\\d{1,2}', key: 'seconds' },
  SSS: { digits: '\\d{3}', key: 'milliseconds' },
};

const DEFAULTS: DateParts = {
  year: 1970,
  month: 0,
  day: 1,
  hours: 0,
  minutes: 0,
  seconds: 0,
  milliseconds: 0,
};

const escapeRegExp = (text: string): string => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/**
 * Parses a string with a pattern, in local time (or UTC with `{ utc: true }`).
 * Returns `null` if the string doesn't match or describes an impossible date (Feb 30,
 * hour 25, or a local time skipped by a DST change).
 *
 * Tokens: `YYYY`, `MM` `M`, `DD` `D`, `HH` `H` (24-hour), `mm` `m`, `ss` `s`, `SSS`.
 * Wrap literal text in brackets: `[T]` (an unclosed `[` makes the rest literal).
 * Single-letter tokens are greedy: they take two digits when available and never give them
 * back, so `'DM'` reads `'112'` as day 11, month 2. Missing fields default to
 * 1970-01-01 00:00:00.000. Runs in linear time, so untrusted patterns and inputs are safe.
 *
 * @throws {RangeError} if the pattern is too large for the regex engine to compile.
 * @example
 * parseDate('25/12/2026', 'DD/MM/YYYY'); // Date for Dec 25 2026, 00:00 local
 * parseDate('31/02/2026', 'DD/MM/YYYY'); // null
 */
export const parseDate = (
  input: string,
  pattern: string,
  { utc = false }: DateOptions = {},
): Date | null => {
  // `(?:]|$)` lets an unclosed `[` match to the end, so each `[` is scanned once (linear).
  const tokens = [
    ...pattern.matchAll(/\[([^\]]*)(?:]|$)|YYYY|MM?|DD?|HH?|mm?|ss?|SSS|[\s\S]/g),
  ].map(([token, literal]) => ({
    text: literal ?? token,
    field: literal === undefined ? FIELDS[token] : undefined,
  }));
  // Each field uses `(?=(?<name>digits))\k<name>`, which acts as an atomic group: the
  // digits it takes are never given back, so no backtracking can occur. Literal text is
  // always escaped, so the pattern can't inject regex syntax.
  const source = tokens
    .map(({ text, field }, i) =>
      field ? `(?=(?<f${i}>${field.digits}))\\k<f${i}>` : escapeRegExp(text),
    )
    .join('');
  // Every part of `source` is escaped or fixed, so this can only fail when the pattern
  // exceeds the engine's regex size limit. V8 compiles lazily, so that error surfaces on
  // `exec`, not on construction.
  let match: RegExpExecArray | null;
  try {
    match = new RegExp(`^${source}$`).exec(input);
  } catch (cause) {
    throw new RangeError('parseDate: pattern is too large', { cause });
  }
  if (!match) return null;

  // `groups` is undefined when the pattern has no fields.
  const groups = match.groups ?? {};
  const parts = tokens.reduce<DateParts>(
    (acc, { field }, i) =>
      field
        ? { ...acc, [field.key]: Number(groups[`f${i}`]) - (field.key === 'month' ? 1 : 0) }
        : acc,
    DEFAULTS,
  );
  const date = fromParts(parts, utc);
  const actual = getParts(date, utc);
  const valid = (Object.keys(parts) as (keyof DateParts)[]).every((k) => actual[k] === parts[k]);
  return valid ? date : null;
};
