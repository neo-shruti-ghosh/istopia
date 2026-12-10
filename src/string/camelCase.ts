import { capitalize } from './capitalize';
import { words } from './words';

/**
 * Converts a string to camelCase.
 *
 * @example
 * camelCase('Hello world'); // 'helloWorld'
 * camelCase('XML_http-request'); // 'xmlHttpRequest'
 */
export const camelCase = (str: string): string =>
  words(str)
    .map((word, i) => (i === 0 ? word.toLowerCase() : capitalize(word.toLowerCase())))
    .join('');
