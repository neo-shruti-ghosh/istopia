import { describe, expect, it } from 'vitest';
import { words } from './words';

describe('words', () => {
  it('splits on separators and case changes', () => {
    expect(words('foo_bar-baz qux')).toEqual(['foo', 'bar', 'baz', 'qux']);
    expect(words('fooBarBaz')).toEqual(['foo', 'Bar', 'Baz']);
  });
  it('keeps acronyms together', () => {
    expect(words('XMLHttpRequest')).toEqual(['XML', 'Http', 'Request']);
    expect(words('getHTML')).toEqual(['get', 'HTML']);
  });
  it('splits letters from numbers', () => {
    expect(words('version2Update')).toEqual(['version', '2', 'Update']);
  });
  it('handles unicode letters and drops apostrophes', () => {
    expect(words('café déjà-vu')).toEqual(['café', 'déjà', 'vu']);
    expect(words('日本 語')).toEqual(['日本', '語']);
    expect(words("don't stop")).toEqual(['dont', 'stop']);
  });
  it('returns [] when there are no words', () => {
    expect(words('')).toEqual([]);
    expect(words(' -_ ')).toEqual([]);
  });
});
