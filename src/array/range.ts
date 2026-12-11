// Guards against out-of-memory crashes (which can't be caught) from huge or untrusted
// arguments: 10 million numbers is about 80 MB.
const MAX_LENGTH = 10_000_000;

/**
 * Creates an array of numbers from `start` up to (but not including) `end`.
 * With one argument, counts from 0. `step` defaults to `1` or `-1` depending on direction;
 * a step pointing away from `end` yields `[]`. Values are computed as `start + i * step`,
 * so fractional steps don't accumulate float drift.
 *
 * @throws {RangeError} if any argument is not finite, `step` is 0, or the result would have
 * more than 10,000,000 items (checked before anything is allocated).
 * @example
 * range(4); // [0, 1, 2, 3]
 * range(1, 10, 3); // [1, 4, 7]
 * range(3, 0); // [3, 2, 1]
 */
export const range = (startOrEnd: number, maybeEnd?: number, maybeStep?: number): number[] => {
  const [start, end] = maybeEnd === undefined ? [0, startOrEnd] : [startOrEnd, maybeEnd];
  const step = maybeStep ?? (start <= end ? 1 : -1);
  if (![start, end, step].every(Number.isFinite) || step === 0) {
    throw new RangeError(`range: invalid arguments (${start}, ${end}, ${step})`);
  }
  const length = Math.max(0, Math.ceil((end - start) / step));
  if (length > MAX_LENGTH) {
    throw new RangeError(`range: ${length} items exceeds the limit of ${MAX_LENGTH}`);
  }
  return Array.from({ length }, (_, i) => start + i * step);
};
