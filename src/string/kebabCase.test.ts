import { describe, expect, it } from 'vitest';
import { kebabCase } from './kebabCase';

describe('kebabCase', () => {
  it('converts from various cases', () => {
    expect(kebabCase('helloWorld')).toBe('hello-world');
    expect(kebabCase('Hello World')).toBe('hello-world');
    expect(kebabCase('snake_case_here')).toBe('snake-case-here');
    expect(kebabCase('XMLHttpRequest')).toBe('xml-http-request');
  });
  it('collapses extra separators and handles empty input', () => {
    expect(kebabCase('  --foo__bar--  ')).toBe('foo-bar');
    expect(kebabCase('')).toBe('');
  });
});
