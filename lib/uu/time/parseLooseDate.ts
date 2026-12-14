/**
 * Parse a loose `YYYY-M-D` (or Date-parseable) string into a `Date`.
 *
 * Prefer UTC construction when three numeric parts are present. Otherwise try
 * `Date.parse`. When both fail, return a copy of `fallback`.
 *
 * @param value - Date string such as `"2022-9-08"`.
 * @param fallback - Date used when parsing fails.
 * @returns Parsed date (UTC midnight for `YYYY-M-D` shapes).
 *
 * @example
 * ```ts
 * parseLooseDate("2022-9-08", new Date("1970-01-01"));
 * // 2022-09-08T00:00:00.000Z
 * ```
 */
export function parseLooseDate(value: string, fallback: Date): Date {
  const parts = value.split("-").map((p) => Number.parseInt(p, 10));
  if (parts.length === 3 && parts.every((n) => Number.isFinite(n))) {
    const y = parts[0] as number;
    const mo = parts[1] as number;
    const d = parts[2] as number;
    return new Date(Date.UTC(y, mo - 1, d));
  }
  const t = Date.parse(value);
  if (!Number.isNaN(t)) return new Date(t);
  return new Date(fallback.getTime());
}
