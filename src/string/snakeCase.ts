import { words } from './words';

/**
 * Converts a string to snake_case.
 *
 * @example
 * snakeCase('helloWorld'); // 'hello_world'
 * snakeCase('Foo-Bar'); // 'foo_bar'
 */
export const snakeCase = (str: string): string =>
  words(str)
    .map((word) => word.toLowerCase())
    .join('_');
