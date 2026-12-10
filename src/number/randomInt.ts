/**
 * Returns a random integer in the inclusive range `[min, max]`, using `Math.random`
 * (not cryptographically secure). Fractional bounds are narrowed inward (`ceil(min)`,
 * `floor(max)`).
 *
 * @throws {RangeError} if the bounds are not finite or contain no integer.
 * @example
 * randomInt(1, 6); // 1, 2, 3, 4, 5, or 6
 */
export const randomInt = (min: number, max: number): number => {
  const low = Math.ceil(min);
  const high = Math.floor(max);
  if (!Number.isFinite(low) || !Number.isFinite(high) || low > high) {
    throw new RangeError(`randomInt: no integer in range [${min}, ${max}]`);
  }
  return low + Math.floor(Math.random() * (high - low + 1));
};
