/**
 * Checks whether a number is in the half-open range `[start, end)`.
 * Bounds are swapped if `start > end`. `NaN` anywhere returns `false`.
 *
 * @example
 * inRange(3, 0, 5); // true
 * inRange(5, 0, 5); // false
 * inRange(-2, 0, -5); // true
 */
export const inRange = (value: number, start: number, end: number): boolean => {
  const low = Math.min(start, end);
  const high = Math.max(start, end);
  return value >= low && value < high;
};
