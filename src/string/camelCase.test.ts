import { describe, expect, it } from 'vitest';
import { camelCase } from './camelCase';

describe('camelCase', () => {
  it('converts from various cases', () => {
    expect(camelCase('Hello world')).toBe('helloWorld');
    expect(camelCase('foo-bar_baz')).toBe('fooBarBaz');
    expect(camelCase('XML_http-request')).toBe('xmlHttpRequest');
    expect(camelCase('already camelCase')).toBe('alreadyCamelCase');
  });
  it('handles numbers and empty input', () => {
    expect(camelCase('version 2 update')).toBe('version2Update');
    expect(camelCase('')).toBe('');
    expect(camelCase('--')).toBe('');
  });
});
