/**
 * Checks whether `date` is strictly earlier than `other`. Invalid dates return `false`.
 *
 * @example
 * isBefore(new Date(2026, 0, 1), new Date(2026, 0, 2)); // true
 */
export const isBefore = (date: Date, other: Date): boolean => date.getTime() < other.getTime();
