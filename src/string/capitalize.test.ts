import { describe, expect, it } from 'vitest';
import { capitalize } from './capitalize';

describe('capitalize', () => {
  it('uppercases only the first character', () => {
    expect(capitalize('hello world')).toBe('Hello world');
    expect(capitalize('hELLO')).toBe('HELLO');
  });
  it('handles empty and non-letter starts', () => {
    expect(capitalize('')).toBe('');
    expect(capitalize('1abc')).toBe('1abc');
  });
  it('handles unicode and surrogate pairs', () => {
    expect(capitalize('élan')).toBe('Élan');
    expect(capitalize('😀ok')).toBe('😀ok');
  });
});
