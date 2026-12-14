/**
 * Detect whether `window.localStorage` is usable in the current runtime.
 *
 * Returns `false` during SSR, in private modes that throw on access, or when
 * storage is disabled. Used by storage organisms to fail closed safely.
 *
 * @returns `true` when localStorage get/set/remove is available.
 */
export function isStorageAvailable(): boolean {
  try {
    if (typeof globalThis === "undefined" || !("localStorage" in globalThis)) {
      return false;
    }
    const storage = globalThis.localStorage;
    const probe = "__utilities_storage_probe__";
    storage.setItem(probe, "1");
    storage.removeItem(probe);
    return true;
  } catch {
    return false;
  }
}
