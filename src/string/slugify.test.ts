import { describe, expect, it } from 'vitest';
import { slugify } from './slugify';

describe('slugify', () => {
  it('lowercases and hyphenates', () => {
    expect(slugify('Hello, World!')).toBe('hello-world');
    expect(slugify('  Multiple   spaces -- here  ')).toBe('multiple-spaces-here');
  });
  it('strips accents', () => {
    expect(slugify('Crème brûlée')).toBe('creme-brulee');
  });
  it('keeps digits and drops unsupported characters', () => {
    expect(slugify('Top 10 tips 🚀')).toBe('top-10-tips');
    expect(slugify('日本語')).toBe('');
  });
  it('handles empty input', () => {
    expect(slugify('')).toBe('');
  });
});
