import { describe, expect, expectTypeOf, it } from 'vitest';
import { hasLength } from './hasLength';

describe('hasLength', () => {
  it('checks the exact length', () => {
    expect(hasLength([1, 2], 2)).toBe(true);
    expect(hasLength([1, 2], 3)).toBe(false);
    expect(hasLength([], 0)).toBe(true);
    expect(hasLength(new Array<number>(3), 3)).toBe(true);
  });
  it('returns false for negative, fractional, and NaN lengths', () => {
    expect(hasLength([], -1)).toBe(false);
    expect(hasLength([1], 1.5)).toBe(false);
    expect(hasLength([], NaN)).toBe(false);
  });
  it('narrows to a tuple for literal lengths', () => {
    const parts: string[] = 'a:b'.split(':');
    if (hasLength(parts, 2)) {
      expectTypeOf(parts).toEqualTypeOf<[string, string]>();
    }
  });
  it('keeps T[] for non-literal lengths', () => {
    const parts: string[] = ['a'];
    const n: number = 1;
    if (hasLength(parts, n)) {
      expectTypeOf(parts).toEqualTypeOf<string[]>();
    }
  });
});
