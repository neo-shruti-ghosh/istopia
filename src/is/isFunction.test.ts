import { describe, expect, it } from 'vitest';
import { isFunction } from './isFunction';

describe('isFunction', () => {
  it('accepts all kinds of callables', () => {
    [
      function () {},
      () => {},
      async () => {},
      function* () {},
      class Foo {
        method() {}
      },
      Math.max,
    ].forEach((v) => expect(isFunction(v)).toBe(true));
  });
  it('rejects non-callables', () => {
    [{}, null, 'fn', { call() {} }].forEach((v) => expect(isFunction(v)).toBe(false));
  });
});
