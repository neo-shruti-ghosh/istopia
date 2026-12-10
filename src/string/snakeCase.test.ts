import { describe, expect, it } from 'vitest';
import { snakeCase } from './snakeCase';

describe('snakeCase', () => {
  it('converts from various cases', () => {
    expect(snakeCase('helloWorld')).toBe('hello_world');
    expect(snakeCase('Foo-Bar')).toBe('foo_bar');
    expect(snakeCase('getHTMLPage')).toBe('get_html_page');
  });
  it('collapses extra separators and handles empty input', () => {
    expect(snakeCase('__a  b__')).toBe('a_b');
    expect(snakeCase('')).toBe('');
  });
});
