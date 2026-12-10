import { describe, expect, it } from 'vitest';
import { isPromise } from './isPromise';

describe('isPromise', () => {
  it('accepts native promises', () => {
    expect(isPromise(Promise.resolve(1))).toBe(true);
  });
  it('accepts promise-like objects and functions with then and catch', () => {
    expect(isPromise({ then() {}, catch() {} })).toBe(true);
    expect(isPromise(Object.assign(() => {}, { then() {}, catch() {} }))).toBe(true);
  });
  it('rejects bare thenables and non-promises', () => {
    [{ then() {} }, { then: 1, catch: 1 }, null, undefined, 1, 'p', () => {}].forEach((v) =>
      expect(isPromise(v)).toBe(false),
    );
  });
});
