/**
 * Creates a date from a Unix timestamp in milliseconds (default) or seconds.
 *
 * @example
 * fromTimestamp(1767225600, 's').toISOString(); // '2026-01-01T00:00:00.000Z'
 */
export const fromTimestamp = (timestamp: number, unit: 'ms' | 's' = 'ms'): Date =>
  new Date(unit === 's' ? timestamp * 1000 : timestamp);
