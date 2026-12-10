import { describe, expect, it } from 'vitest';
import { isEmpty } from './isEmpty';

describe('isEmpty', () => {
  it('detects empty collections', () => {
    ['', [], {}, Object.create(null), new Map(), new Set()].forEach((v) =>
      expect(isEmpty(v)).toBe(true),
    );
  });
  it('detects non-empty collections', () => {
    [' ', [undefined], { a: 1 }, new Map([[1, 1]]), new Set([0])].forEach((v) =>
      expect(isEmpty(v)).toBe(false),
    );
  });
  it('judges sparse arrays by length', () => {
    expect(isEmpty(new Array(3))).toBe(false);
  });
  it('counts symbol and non-enumerable keys', () => {
    expect(isEmpty({ [Symbol('s')]: 1 })).toBe(false);
    expect(isEmpty(Object.defineProperty({}, 'hidden', { value: 1 }))).toBe(false);
  });
  it('returns false for unsupported types, including nil', () => {
    [
      null,
      undefined,
      0,
      NaN,
      false,
      () => {},
      new Date(),
      new (class Empty {
        method() {}
      })(),
    ].forEach((v) => expect(isEmpty(v)).toBe(false));
  });
});
