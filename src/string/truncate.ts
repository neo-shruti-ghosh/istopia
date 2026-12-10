/**
 * Shortens a string to at most `maxLength` characters, ending with `omission`.
 * Length is counted in code points, so emoji are never split. The result never exceeds
 * `maxLength`, even when `omission` is longer than it. `NaN` or negative lengths count as 0.
 *
 * @example
 * truncate('Hello world', 8); // 'Hello...'
 * truncate('Hello world', 8, '…'); // 'Hello w…'
 * truncate('Hi', 8); // 'Hi'
 */
export const truncate = (str: string, maxLength: number, omission = '...'): string => {
  const max = Number.isNaN(maxLength) ? 0 : Math.max(0, Math.floor(maxLength));
  const chars = [...str];
  if (chars.length <= max) return str;
  const omissionChars = [...omission];
  if (omissionChars.length >= max) return omissionChars.slice(0, max).join('');
  return chars.slice(0, max - omissionChars.length).join('') + omission;
};
