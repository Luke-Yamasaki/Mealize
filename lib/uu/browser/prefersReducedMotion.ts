/**
 * Report whether the user prefers reduced motion.
 *
 * Browser-only. Returns `false` when `matchMedia` is unavailable (SSR / Node).
 *
 * @returns `true` when `(prefers-reduced-motion: reduce)` matches.
 *
 * @example
 * ```ts
 * if (prefersReducedMotion()) {
 *   // skip decorative animation
 * }
 * ```
 */
export function prefersReducedMotion(): boolean {
  if (typeof globalThis.matchMedia !== "function") {
    return false;
  }
  return globalThis.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
