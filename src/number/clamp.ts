/**
 * Restricts a number to the inclusive range `[min, max]`. `NaN` input returns `NaN`.
 *
 * @throws {RangeError} if `min` is greater than `max` or either bound is `NaN`.
 * @example
 * clamp(15, 0, 10); // 10
 * clamp(-5, 0, 10); // 0
 */
export const clamp = (value: number, min: number, max: number): number => {
  if (Number.isNaN(min) || Number.isNaN(max) || min > max) {
    throw new RangeError(`clamp: invalid range [${min}, ${max}]`);
  }
  return Math.min(Math.max(value, min), max);
};
