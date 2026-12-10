import { describe, expect, it } from 'vitest';
import { groupBy } from './groupBy';

describe('groupBy', () => {
  it('groups by the returned key', () => {
    expect(groupBy([1, 2, 3, 4], (n) => (n % 2 ? 'odd' : 'even'))).toEqual({
      odd: [1, 3],
      even: [2, 4],
    });
  });
  it('passes the index to keyFn', () => {
    expect(groupBy(['a', 'b', 'c'], (_, i) => (i < 2 ? 'first' : 'rest'))).toEqual({
      first: ['a', 'b'],
      rest: ['c'],
    });
  });
  it('safely handles keys like __proto__', () => {
    const result = groupBy(['x', 'y'], (s) => (s === 'x' ? '__proto__' : 'constructor'));
    expect(Object.getPrototypeOf(result)).toBeNull();
    expect(result.__proto__).toEqual(['x']);
    expect(result.constructor).toEqual(['y']);
  });
  it('reads holes as undefined', () => {
    // eslint-disable-next-line no-sparse-arrays
    expect(groupBy([1, , 1], (n) => String(n))).toEqual({ '1': [1, 1], undefined: [undefined] });
  });
  it('returns an empty object for an empty array', () => {
    expect(groupBy([], () => 'k')).toEqual({});
  });
});
