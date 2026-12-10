import { describe, expect, it } from 'vitest';
import { compact } from './compact';

describe('compact', () => {
  it('removes every falsy value', () => {
    expect(compact([0, -0, 0n, 1, false, 2, '', 3, null, undefined, NaN])).toEqual([1, 2, 3]);
  });
  it('keeps truthy look-alikes', () => {
    expect(compact(['0', 'false', [], {}])).toEqual(['0', 'false', [], {}]);
  });
  it('drops holes in sparse arrays', () => {
    // eslint-disable-next-line no-sparse-arrays
    expect(compact([1, , 2])).toEqual([1, 2]);
  });
});
