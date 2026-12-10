import { describe, expect, it } from 'vitest';
import { last } from './last';

describe('last', () => {
  it('returns the last element', () => {
    expect(last([1, 2, 3])).toBe(3);
    expect(last(['only'])).toBe('only');
  });
  it('returns undefined for empty arrays and trailing holes', () => {
    expect(last([])).toBeUndefined();
    expect(last(new Array<number>(3))).toBeUndefined();
  });
});
