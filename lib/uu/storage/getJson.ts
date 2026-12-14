import { isStorageAvailable } from "./isStorageAvailable";

/**
 * Read and parse a JSON value from `localStorage`.
 *
 * SSR-safe: returns `fallback` when storage is unavailable or the value is missing/invalid.
 *
 * @typeParam T - Expected parsed type.
 * @param key - Storage key.
 * @param fallback - Value returned when read/parse fails.
 * @returns Parsed value or `fallback`.
 *
 * @example
 * ```ts
 * const prefs = getJson("prefs", { theme: "light" });
 * ```
 */
export function getJson<T>(key: string, fallback: T): T {
  if (!isStorageAvailable()) {
    return fallback;
  }

  try {
    const raw = globalThis.localStorage.getItem(key);
    if (raw == null) {
      return fallback;
    }
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}
