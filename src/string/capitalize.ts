/**
 * Uppercases the first character of a string and leaves the rest unchanged.
 * Surrogate pairs (e.g. emoji) are treated as a single character.
 *
 * @example
 * capitalize('hello world'); // 'Hello world'
 * capitalize('hELLO'); // 'HELLO'
 */
export const capitalize = (str: string): string => {
  const [first = '', ...rest] = str;
  return first.toUpperCase() + rest.join('');
};
