import { words } from './words';

/**
 * Converts a string to kebab-case.
 *
 * @example
 * kebabCase('helloWorld'); // 'hello-world'
 * kebabCase('XMLHttpRequest'); // 'xml-http-request'
 */
export const kebabCase = (str: string): string =>
  words(str)
    .map((word) => word.toLowerCase())
    .join('-');
