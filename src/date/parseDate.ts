import { type DateOptions, type DateParts, fromParts, getParts } from './parts';

const FIELDS: Partial<Record<string, { source: string; key: keyof DateParts }>> = {
  YYYY: { source: '(\\d{4})', key: 'year' },
  MM: { source: '(\\d{2})', key: 'month' },
  M: { source: '(\\d{1,2})', key: 'month' },
  DD: { source: '(\\d{2})', key: 'day' },
  D: { source: '(\\d{1,2})', key: 'day' },
  HH: { source: '(\\d{2})', key: 'hours' },
  H: { source: '(\\d{1,2})', key: 'hours' },
  mm: { source: '(\\d{2})', key: 'minutes' },
  m: { source: '(\\d{1,2})', key: 'minutes' },
  ss: { source: '(\\d{2})', key: 'seconds' },
  s: { source: '(\\d{1,2})', key: 'seconds' },
  SSS: { source: '(\\d{3})', key: 'milliseconds' },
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
 * Wrap literal text in brackets: `[T]`. Missing fields default to 1970-01-01 00:00:00.000.
 *
 * @example
 * parseDate('25/12/2026', 'DD/MM/YYYY'); // Date for Dec 25 2026, 00:00 local
 * parseDate('31/02/2026', 'DD/MM/YYYY'); // null
 */
export const parseDate = (
  input: string,
  pattern: string,
  { utc = false }: DateOptions = {},
): Date | null => {
  const tokens = [...pattern.matchAll(/\[([^\]]*)]|YYYY|MM?|DD?|HH?|mm?|ss?|SSS|[\s\S]/g)];
  const source = tokens
    .map(([token, literal]) => literal ?? FIELDS[token]?.source ?? escapeRegExp(token))
    .join('');
  const keys = tokens.flatMap(([token, literal]) => {
    const field = literal === undefined ? FIELDS[token] : undefined;
    return field ? [field.key] : [];
  });
  const match = new RegExp(`^${source}$`).exec(input);
  if (!match) return null;

  const parts = keys.reduce<DateParts>(
    (acc, key, i) => ({ ...acc, [key]: Number(match[i + 1]) - (key === 'month' ? 1 : 0) }),
    DEFAULTS,
  );
  const date = fromParts(parts, utc);
  const actual = getParts(date, utc);
  const valid = (Object.keys(parts) as (keyof DateParts)[]).every((k) => actual[k] === parts[k]);
  return valid ? date : null;
};
