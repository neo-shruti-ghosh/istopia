/**
 * Checks whether `date` is strictly later than `other`. Invalid dates return `false`.
 *
 * @example
 * isAfter(new Date(2026, 0, 2), new Date(2026, 0, 1)); // true
 */
export const isAfter = (date: Date, other: Date): boolean => date.getTime() > other.getTime();
