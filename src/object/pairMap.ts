// Internal (not exported from the package): a map keyed by a pair of objects. Almost every
// object is paired with just one partner, so that first partner is stored inline and a
// nested Map is only allocated when an object gains a second partner.
export interface PairMap<V> {
  get: (a: object, b: object) => V | undefined;
  set: (a: object, b: object, value: V) => void;
}

export const createPairMap = <V>(): PairMap<V> => {
  const first = new Map<object, { partner: object; value: V }>();
  const extra = new Map<object, Map<object, V>>();
  return {
    get: (a, b) => {
      const entry = first.get(a);
      if (entry === undefined) return undefined;
      return entry.partner === b ? entry.value : extra.get(a)?.get(b);
    },
    set: (a, b, value) => {
      const entry = first.get(a);
      if (entry === undefined || entry.partner === b) {
        first.set(a, { partner: b, value });
        return;
      }
      const partners = extra.get(a);
      if (partners) partners.set(b, value);
      else extra.set(a, new Map([[b, value]]));
    },
  };
};
