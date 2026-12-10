/**
 * Converts a date to a Unix timestamp in milliseconds (default) or whole seconds
 * (rounded down, so pre-1970 dates stay correct). Invalid dates return `NaN`.
 *
 * @example
 * toTimestamp(new Date('2026-01-01T00:00:00Z')); // 1767225600000
 * toTimestamp(new Date('2026-01-01T00:00:00Z'), 's'); // 1767225600
 */
export const toTimestamp = (date: Date, unit: 'ms' | 's' = 'ms'): number =>
  unit === 's' ? Math.floor(date.getTime() / 1000) : date.getTime();
