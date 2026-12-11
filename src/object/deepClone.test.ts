import { describe, expect, it } from 'vitest';
import { deepClone } from './deepClone';

describe('deepClone', () => {
  it('returns primitives and functions as-is', () => {
    const fn = () => 1;
    [1, 'a', null, undefined, NaN, 1n, fn].forEach((v) => expect(deepClone(v)).toBe(v));
  });
  it('deeply copies objects and arrays', () => {
    const original = { a: [1, { b: 2 }], c: { d: 'e' } };
    const copy = deepClone(original);
    expect(copy).toEqual(original);
    expect(copy.a).not.toBe(original.a);
    expect(copy.a[1]).not.toBe(original.a[1]);
    expect(copy.c).not.toBe(original.c);
  });
  it('copies dates and regexps', () => {
    const date = new Date(123);
    const re = /x+/gi;
    const copy = deepClone({ date, re });
    expect(copy.date).not.toBe(date);
    expect(copy.date.getTime()).toBe(123);
    expect(copy.re).not.toBe(re);
    expect(copy.re.source).toBe('x+');
    expect(copy.re.flags).toBe('gi');
  });
  it('deeply copies maps and sets', () => {
    const key = { k: 1 };
    const map = new Map([[key, { v: 1 }]]);
    const set = new Set([{ s: 1 }]);
    const copy = deepClone({ map, set });
    expect(copy.map).not.toBe(map);
    expect([...copy.map.keys()]).toEqual([key]);
    expect([...copy.map.keys()][0]).not.toBe(key);
    expect([...copy.map.values()]).toEqual([{ v: 1 }]);
    expect(copy.set).not.toBe(set);
    expect([...copy.set]).toEqual([{ s: 1 }]);
    expect([...copy.set][0]).not.toBe([...set][0]);
  });
  it('preserves holes in sparse arrays', () => {
    // eslint-disable-next-line no-sparse-arrays
    const copy = deepClone([1, , 3]);
    expect(copy).toHaveLength(3);
    expect(1 in copy).toBe(false);
  });
  it('preserves null and custom prototypes', () => {
    const nullProto = Object.assign(Object.create(null) as Record<string, number>, { a: 1 });
    expect(Object.getPrototypeOf(deepClone(nullProto))).toBeNull();
    class Point {
      constructor(
        public x: number,
        public y: number,
      ) {}
    }
    const copy = deepClone(new Point(1, 2));
    expect(copy).toBeInstanceOf(Point);
    expect(copy).toEqual(new Point(1, 2));
  });
  it('copies symbol keys and a __proto__ key safely', () => {
    const sym = Symbol('s');
    const obj = JSON.parse('{"__proto__": {"polluted": true}}') as Record<PropertyKey, unknown>;
    obj[sym] = 1;
    const copy = deepClone(obj);
    expect(copy[sym]).toBe(1);
    expect(Object.hasOwn(copy, '__proto__')).toBe(true);
    expect(Object.getPrototypeOf(copy)).toBe(Object.prototype);
  });
  it('handles circular references in objects, arrays, maps, and sets', () => {
    const obj: Record<string, unknown> = { name: 'root' };
    obj.self = obj;
    const arr: unknown[] = [];
    arr.push(arr);
    const map = new Map<string, unknown>();
    map.set('me', map);
    const set = new Set<unknown>();
    set.add(set);
    const copy = deepClone({ obj, arr, map, set });
    expect(copy.obj.self).toBe(copy.obj);
    expect(copy.obj).not.toBe(obj);
    expect(copy.arr[0]).toBe(copy.arr);
    expect(copy.map.get('me')).toBe(copy.map);
    expect([...copy.set][0]).toBe(copy.set);
  });
  it('clones structures nested deeper than the call stack', () => {
    type Node = { child?: Node; leaf?: string };
    const depth = 100_000;
    const original = Array.from({ length: depth }).reduce<Node>((inner) => ({ child: inner }), {
      leaf: 'end',
    });
    let copy: Node = deepClone(original);
    let source: Node = original;
    let levels = 0;
    // Plain boolean instead of expect() per level: Vitest formats the deeply nested
    // objects it is given, which overflows the stack itself.
    let allCopied = true;
    while (copy.child && source.child) {
      allCopied &&= copy !== source;
      copy = copy.child;
      source = source.child;
      levels += 1;
    }
    expect(levels).toBe(depth);
    expect(allCopied).toBe(true);
    expect(copy).toEqual({ leaf: 'end' });
    expect(copy === source).toBe(false);
  });
  it('clones deeply nested arrays', () => {
    const depth = 100_000;
    const original = Array.from({ length: depth }).reduce<unknown[]>((inner) => [inner], []);
    let copy = deepClone(original);
    let levels = 0;
    while (copy.length === 1) {
      copy = copy[0] as unknown[];
      levels += 1;
    }
    expect(levels).toBe(depth);
  });
  it('keeps shared dates and regexps shared', () => {
    const date = new Date(0);
    const re = /x/;
    const copy = deepClone({ d1: date, d2: date, r1: re, r2: re });
    expect(copy.d1).toBe(copy.d2);
    expect(copy.d1).not.toBe(date);
    expect(copy.r1).toBe(copy.r2);
    expect(copy.r1).not.toBe(re);
  });
  it('keeps shared references shared', () => {
    const shared = { s: 1 };
    const copy = deepClone({ a: shared, b: shared });
    expect(copy.a).toBe(copy.b);
    expect(copy.a).not.toBe(shared);
  });
});
