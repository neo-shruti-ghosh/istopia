import { describe, expect, it } from 'vitest';
import { isBlank } from './isBlank';

describe('isBlank', () => {
  it('detects empty and whitespace-only strings', () => {
    ['', ' ', '\t\n', ' '].forEach((s) => expect(isBlank(s)).toBe(true));
  });
  it('rejects strings with content', () => {
    [' a ', '0', '.'].forEach((s) => expect(isBlank(s)).toBe(false));
  });
});
