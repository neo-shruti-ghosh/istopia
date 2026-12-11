// Shifts the decimal point via exponent notation to avoid float errors like 1.005 * 100.
const shift = (value: number, exponent: number): number => {
  const [mantissa, exp = '0'] = `${value}`.split('e');
  return Number(`${mantissa}e${Number(exp) + exponent}`);
};

/**
 * Rounds a number to `precision` decimal places (negative precision rounds to tens,
 * hundreds, ...). Avoids classic float errors: `round(1.005, 2)` is `1.01`.
 * Halves round toward +Infinity, like `Math.round`. `NaN` and `±Infinity` are returned as-is.
 *
 * @throws {RangeError} if `precision` is not an integer.
 * @example
 * round(3.14159, 2); // 3.14
 * round(1.005, 2); // 1.01
 * round(1234, -2); // 1200
 */
export const round = (value: number, precision = 0): number => {
  if (!Number.isInteger(precision)) {
    throw new RangeError(`round: precision must be an integer, got ${precision}`);
  }
  if (!Number.isFinite(value)) return value;
  const shifted = shift(value, precision);
  // More decimals than a double can hold: nothing to round.
  if (!Number.isFinite(shifted)) return value;
  return shift(Math.round(shifted), -precision);
};
