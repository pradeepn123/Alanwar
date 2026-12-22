/**
 * A localStorage-backed value that React components can subscribe to with
 * `useSyncExternalStore`. Falls back to memory when storage is unavailable.
 */
export type PersistentStore<T> = {
  get: () => T;
  getServer: () => T;
  set: (next: T) => void;
  subscribe: (listener: () => void) => () => void;
};

export function createPersistentStore<T>(
  key: string,
  fallback: T,
  isValid: (value: unknown) => value is T,
): PersistentStore<T> {
  const listeners = new Set<() => void>();
  let cachedRaw: string | null = null;
  let cached = fallback;
  let memoryOnly = false;

  function get() {
    if (memoryOnly) return cached;
    try {
      const raw = localStorage.getItem(key);
      if (raw === cachedRaw) return cached;
      cachedRaw = raw;
      cached = fallback;
      if (raw !== null) {
        const parsed: unknown = JSON.parse(raw);
        if (isValid(parsed)) cached = parsed;
      }
    } catch {
      // Blocked storage or malformed JSON: keep the last known value.
    }
    return cached;
  }

  return {
    get,
    getServer: () => fallback,
    set(next) {
      try {
        const raw = JSON.stringify(next);
        localStorage.setItem(key, raw);
        cachedRaw = raw;
      } catch {
        memoryOnly = true;
      }
      cached = next;
      listeners.forEach((listener) => listener());
    },
    subscribe(listener) {
      listeners.add(listener);
      window.addEventListener('storage', listener);
      return () => {
        listeners.delete(listener);
        window.removeEventListener('storage', listener);
      };
    },
  };
}
