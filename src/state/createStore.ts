import { useSyncExternalStore } from 'react';

/**
 * A tiny store: one object, subscribe/notify, a hook with a selector.
 * Enough for session, bag, lookbooks and draft state without another dependency.
 */
export function createStore<T extends object>(initial: T) {
  let state = initial;
  const subs = new Set<() => void>();
  const get = () => state;
  const set = (patch: Partial<T> | ((prev: T) => Partial<T>)) => {
    const next = typeof patch === 'function' ? patch(state) : patch;
    state = { ...state, ...next };
    subs.forEach((s) => s());
  };
  const subscribe = (fn: () => void) => {
    subs.add(fn);
    return () => {
      subs.delete(fn);
    };
  };
  function use(): T;
  function use<U>(selector: (s: T) => U): U;
  function use<U>(selector?: (s: T) => U) {
    return useSyncExternalStore(subscribe, () => (selector ? selector(state) : state), () => (selector ? selector(initial) : initial));
  }
  const reset = () => set(() => initial);
  return { get, set, subscribe, use, reset };
}
