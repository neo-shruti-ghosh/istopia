import { describe, expect, it } from 'vitest';
import { truncate } from './truncate';

describe('truncate', () => {
  it('leaves short strings alone', () => {
    expect(truncate('Hi', 8)).toBe('Hi');
    expect(truncate('exactly8', 8)).toBe('exactly8');
  });
  it('truncates with the default omission', () => {
    expect(truncate('Hello world', 8)).toBe('Hello...');
  });
  it('supports a custom omission', () => {
    expect(truncate('Hello world', 8, '…')).toBe('Hello w…');
    expect(truncate('Hello world', 5, '')).toBe('Hello');
  });
  it('never exceeds maxLength when omission is too long', () => {
    expect(truncate('Hello world', 2)).toBe('..');
    expect(truncate('Hello world', 0)).toBe('');
  });
  it('treats NaN, negative, and fractional lengths sanely', () => {
    expect(truncate('Hello', NaN)).toBe('');
    expect(truncate('Hello', -3)).toBe('');
    expect(truncate('Hello world', 8.9)).toBe('Hello...');
  });
  it('does not split surrogate pairs', () => {
    expect(truncate('😀😀😀😀😀', 4, '…')).toBe('😀😀😀…');
  });
});
